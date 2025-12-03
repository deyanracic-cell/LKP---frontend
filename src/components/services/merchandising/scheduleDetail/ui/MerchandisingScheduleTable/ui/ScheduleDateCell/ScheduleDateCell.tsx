import React, { memo, useCallback, useMemo, useState } from 'react';

import { Button, Flex, Form, Modal, Tooltip } from 'antd';
import { IScheduleTableContentApi } from 'api/scheduleDelivery/types';
import dayjs, { Dayjs } from 'dayjs';
import { ReactComponent as ModalCloseIcon } from 'icons/modal-close.svg';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising/merchandisingScheduleDetailPageSlice';
import { useAppDispatch } from 'redux/store';
import { DateFormat } from 'types';
import { IWorkingHour, IWorkingHourSchedule } from 'types/merchandisingScheduleDetail';
import { classNames } from 'utils/classNames/classNames';

import { TimeMaskPicker } from '../../../../../../../ui/TimeMaskPicker/TimeMaskPicker';
import { TitleModal } from '../../../../../../../ui/titleModal/titleModal';
import { MerchandisingScheduleDeliveryList } from '../../../MerchandisingScheduleDeliveryList/MerchandisingScheduleDeliveryList';

import cls from './ScheduleDateCell.module.scss';

interface MerchandisingScheduleTableCellDateProps {
    storeWithScheduleDelivery?: IScheduleTableContentApi;
    workingHourScheduleItem?: IWorkingHourSchedule;
    workingHourGUID: IWorkingHour['guid'];
    dayNumber: number;
    date: Dayjs;
}

const withTime = (base: Dayjs, t?: Dayjs | null) =>
    t
        ? base
              .hour(t.hour())
              .minute(t.minute())
              .second(0)
              .millisecond(0)
              .format('YYYY-MM-DDTHH:mm:ss')
        : '';

const time = (d: Dayjs | string) => dayjs(d).format('HH:mm');

export const ScheduleDateCell = memo(
    ({
        storeWithScheduleDelivery,
        date,
        workingHourGUID,
        dayNumber,
        workingHourScheduleItem,
    }: MerchandisingScheduleTableCellDateProps) => {
        const [isOpen, setIsOpen] = useState(false);
        const [form] = Form.useForm();

        const dispatch = useAppDispatch();

        const isPast = useMemo(() => {
            const todayStart = dayjs().startOf('day');
            return dayjs(date).startOf('day').isBefore(todayStart);
        }, [date]);

        React.useEffect(() => {
            if (!isOpen) return;
            const start = workingHourScheduleItem?.start
                ? dayjs(workingHourScheduleItem.start)
                : null;
            const end = workingHourScheduleItem?.end ? dayjs(workingHourScheduleItem.end) : null;
            form.setFieldsValue({ start, end });
        }, [isOpen, workingHourScheduleItem, form]);

        const modalTitle = useMemo(() => {
            return dayjs(date).format(DateFormat.toStringDDDot) || '';
        }, [date]);

        const scheduleDeliveryMods = {
            [cls.highlightCell]: Boolean(storeWithScheduleDelivery),
            [cls.pastDateCell]: isPast, // 👈 перетаскиваем класс сюда
        };

        // ⛔ не открываем модалку, если дата в прошлом
        const open = useCallback(() => {
            if (isPast) return;
            setIsOpen(true);
        }, [isPast]);

        const close = useCallback((e?: React.MouseEvent<HTMLElement>) => {
            e?.stopPropagation?.();
            setIsOpen(false);
        }, []);

        const { setWorkingHourTime, addWorkingHourTime, removeWorkingHourTime } =
            useMerchandisingScheduleDetailPageActions();

        const onClear = useCallback(() => {
            form.setFieldsValue({ start: null, end: null });

            form.setFields([
                { name: 'start', errors: [] },
                { name: 'end', errors: [] },
            ]);

            if (workingHourScheduleItem) {
                dispatch(
                    removeWorkingHourTime({
                        whGuid: workingHourGUID,
                        dayNumber,
                    }),
                );
            }

            close();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [form, workingHourScheduleItem, dispatch, workingHourGUID, dayNumber, close]);

        const onSave = useCallback(async () => {
            try {
                const { start, end } = await form.validateFields();

                if (!start && !end) {
                    onClear();
                    return;
                }

                const startStr = withTime(date, start);
                const endStr = withTime(date, end);

                if (workingHourScheduleItem) {
                    dispatch(
                        setWorkingHourTime({
                            whGuid: workingHourGUID,
                            dayNumber,
                            start: startStr,
                            end: endStr,
                        }),
                    );
                } else {
                    dispatch(
                        addWorkingHourTime({
                            whGuid: workingHourGUID,
                            dayNumber,
                            start: startStr,
                            end: endStr,
                        }),
                    );
                }

                close();
            } catch {
                // empty
            }
        }, [
            form,
            date,
            workingHourScheduleItem,
            close,
            onClear,
            dispatch,
            setWorkingHourTime,
            workingHourGUID,
            dayNumber,
            addWorkingHourTime,
        ]);

        return (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
            <div className={cls.MerchandisingScheduleTableDateCell} onClick={open}>
                <Tooltip
                    title={isPast ? 'Нельзя создать смену на прошедшую дату' : ''}
                    mouseEnterDelay={0.3}
                >
                    <div className={classNames(cls.scheduleDelivery, scheduleDeliveryMods)} />
                </Tooltip>
                {workingHourScheduleItem?.start && (
                    <div className={cls.time}>
                        {time(workingHourScheduleItem?.start)}
                        <br />
                        {time(workingHourScheduleItem?.end)}
                    </div>
                )}

                {isOpen && (
                    <Modal
                        width="400px"
                        className="modal"
                        destroyOnHidden
                        keyboard={false}
                        maskClosable={false}
                        centered
                        open={isOpen}
                        onCancel={close}
                        footer={null}
                        closeIcon={<ModalCloseIcon />}
                        title={<TitleModal text={modalTitle} />}
                    >
                        <Form className={cls.form} layout="horizontal" form={form} size="small">
                            <Flex vertical>
                                <Form.Item
                                    name="start"
                                    label="Начало работы"
                                    className={cls.formItem}
                                    dependencies={['end']}
                                    validateTrigger={['onChange', 'onBlur']}
                                    rules={[
                                        ({ getFieldValue }) => ({
                                            validator(_, value?: Dayjs | null) {
                                                const end = getFieldValue('end') as Dayjs | null;

                                                // required если указан end
                                                if (!value && end) {
                                                    return Promise.reject(
                                                        new Error('Укажите время начала'),
                                                    );
                                                }

                                                // начало не позже окончания (равенство допускаем)
                                                if (value && end && value.isAfter(end)) {
                                                    return Promise.reject(
                                                        new Error(
                                                            'Начало не может быть позже окончания',
                                                        ),
                                                    );
                                                }

                                                return Promise.resolve();
                                            },
                                        }),
                                    ]}
                                >
                                    <TimeMaskPicker
                                        value={form.getFieldValue('start')}
                                        onChange={(v) => form.setFieldValue('start', v)}
                                        allowClear
                                    />
                                </Form.Item>

                                <Form.Item
                                    name="end"
                                    label="Окончание работы"
                                    className={cls.formItem}
                                    dependencies={['start']}
                                    validateTrigger={['onChange', 'onBlur']}
                                    rules={[
                                        ({ getFieldValue }) => ({
                                            validator(_, value?: Dayjs | null) {
                                                const start = getFieldValue(
                                                    'start',
                                                ) as Dayjs | null;

                                                // required если указан start
                                                if (!value && start) {
                                                    return Promise.reject(
                                                        new Error('Укажите время окончания'),
                                                    );
                                                }

                                                // окончание не раньше начала (равенство допускаем)
                                                if (value && start && value.isBefore(start)) {
                                                    return Promise.reject(
                                                        new Error(
                                                            'Окончание не может быть раньше начала',
                                                        ),
                                                    );
                                                }

                                                return Promise.resolve();
                                            },
                                        }),
                                    ]}
                                >
                                    <TimeMaskPicker
                                        value={form.getFieldValue('end')}
                                        onChange={(v) => form.setFieldValue('end', v)}
                                        allowClear
                                    />
                                </Form.Item>

                                <div className={cls.delivery}>
                                    <span className={cls.deliveryTitle}>Поставка:</span>
                                    {!storeWithScheduleDelivery && (
                                        <span>&nbsp;Поставка не ожидается</span>
                                    )}
                                    {storeWithScheduleDelivery && (
                                        <MerchandisingScheduleDeliveryList
                                            className={cls.deliveryList}
                                            scheduleDelivery={
                                                storeWithScheduleDelivery?.scheduleDelivery
                                            }
                                        />
                                    )}
                                </div>

                                <Flex gap={20}>
                                    <Button onClick={onSave} type="default">
                                        Назначить
                                    </Button>
                                    <Button onClick={onClear} type="default">
                                        Очистить
                                    </Button>
                                    <Button onClick={close} type="default">
                                        Закрыть
                                    </Button>
                                </Flex>
                            </Flex>
                        </Form>
                    </Modal>
                )}
            </div>
        );
    },
);
