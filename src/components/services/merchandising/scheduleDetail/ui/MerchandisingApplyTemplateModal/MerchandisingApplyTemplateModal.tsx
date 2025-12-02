import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Checkbox, DatePicker, Flex, Modal, ModalProps, Table, Tooltip } from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import type { ColumnsType } from 'antd/es/table';
import { IMerchandisingScheduleTemplateDetail } from 'api/merchandisingScheduleTemlates/types';
import dayjs, { Dayjs } from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { getMerchandisingScheduleDetailSelectors } from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';
import { applyTemplateThunk } from 'services/merchandising/applyTemplateThunk';
import { DateFormat } from 'types';
import { classNames } from 'utils/classNames/classNames';

import cls from './MerchandisingApplyTemplateModal.module.scss';

interface MerchandisingApplyScheduleModalProps extends ModalProps {
    className?: string;
    selectedTemplate: IMerchandisingScheduleTemplateDetail | undefined;
    closeTemplatesModals: () => void;
    period: Dayjs | null | undefined;
}

export type IApplyDataItem = {
    merchandiser: string;
    guid: string;
    merchandiserName: string;
    storeName: string;
    storeAddress?: string;
    dateFrom: Dayjs | null;
};

const MerchandisingApplyTemplateModal = ({
    className,
    selectedTemplate,
    closeTemplatesModals,
    period,
    ...otherProps
}: MerchandisingApplyScheduleModalProps) => {
    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);
    const { selectedWorkingHours } = useSelector(getMerchandisingScheduleDetailSelectors);

    const applyData: IApplyDataItem[] = useMemo(() => {
        return (selectedWorkingHours ?? []).map((item) => {
            const { merchandiser, guid, merchandiserName, storeName, storeAddress } = item;
            return {
                merchandiser,
                guid,
                merchandiserName,
                storeName,
                storeAddress,
                dateFrom: null,
            };
        });
    }, [selectedWorkingHours]);

    const [data, setData] = useState<IApplyDataItem[]>([]);
    const [applyAll, setApplyAll] = useState(false);
    const [dateFrom, setDateFrom] = useState<Dayjs | null>(null); // глобальная дата

    // Синхронизация данных при открытии модалки / смене выбранных
    useEffect(() => {
        if (otherProps.open) setData(applyData);
    }, [applyData, otherProps.open]);

    const todayStart = dayjs().startOf('day');

    const disabledDate = useMemo(
        () => (current: Dayjs) => {
            if (!current) return false;

            // 1) всё, что строго раньше сегодняшнего дня — запрещаем
            if (current.isBefore(todayStart, 'day')) {
                return true;
            }

            // 2) ограничиваем месяцем периода
            if (period) {
                const periodStart = period.startOf('month');
                const periodEnd = period.endOf('month');

                // всё, что вне месяца периода — запрещаем
                if (current.isBefore(periodStart, 'day') || current.isAfter(periodEnd, 'day')) {
                    return true;
                }
            }

            // остальное разрешено
            return false;
        },
        [todayStart, period],
    );

    const onToggleApplyAll = useCallback(
        (e: CheckboxChangeEvent) => {
            const { checked } = e.target;
            setApplyAll(checked);

            if (checked) {
                // включили: если глобальная дата уже выбрана — разольём её в строки
                if (dateFrom) {
                    setData((prev) => prev.map((row) => ({ ...row, dateFrom })));
                }
            } else {
                // выключили: очистим ВСЕ даты и глобальную тоже
                setData((prev) => prev.map((row) => ({ ...row, dateFrom: null })));
                setDateFrom(null);
            }
        },
        [dateFrom],
    );

    const onChangeGlobalDate = useCallback(
        (val: Dayjs | null) => {
            setDateFrom(val);
            if (applyAll) {
                setData((prev) => prev.map((row) => ({ ...row, dateFrom: val })));
            }
        },
        [applyAll],
    );

    const columns: ColumnsType<IApplyDataItem> = [
        {
            title: 'Сотрудник',
            dataIndex: 'merchandiserName',
            key: 'merchandiserName',
            render: (text: string) => <span>{text}</span>,
            width: 220,
            ellipsis: true,
        },
        {
            title: 'Магазин',
            dataIndex: 'storeName',
            key: 'storeName',

            width: 200,
            ellipsis: true,
            render: (_value, record) => {
                const { storeName } = record;
                const text = `${storeName} ${record?.storeAddress || ''}`;
                return (
                    <Tooltip title={text}>
                        <div className="textOverflow">{text}</div>
                    </Tooltip>
                );
            },
        },
        {
            title: 'Применить с',
            dataIndex: 'dateFrom',
            key: 'dateFrom',
            render: (_value, record) => (
                <DatePicker
                    value={record.dateFrom}
                    format="DD.MM.YYYY"
                    disabledDate={disabledDate}
                    disabled={applyAll} // ✅ заблокировать
                    open={applyAll ? false : undefined} // ✅ даже не раскрывать при true
                    onChange={(val) => {
                        setData((prev) =>
                            prev.map((row) =>
                                row.guid === record.guid ? { ...row, dateFrom: val } : row,
                            ),
                        );
                    }}
                    allowClear
                    style={{ width: '100%' }}
                    defaultPickerValue={period}
                />
            ),
        },
    ];

    const dispatch = useAppDispatch();

    const [isError, setIsError] = useState(false);

    const hasEmpty = useMemo(
        () => data.some((r) => !r.dateFrom) || (applyAll && !dateFrom),
        [data, applyAll, dateFrom],
    );

    useEffect(() => {
        if (isError && !hasEmpty) setIsError(false);
    }, [isError, hasEmpty]);

    const handleOk = () => {
        if (hasEmpty) {
            setIsError(true);
            return;
        }
        if (selectedTemplate?.guid && data) {
            dispatch(
                applyTemplateThunk({
                    supplierId,
                    templateGuid: selectedTemplate.guid,
                    targets: data.map((wh) => ({
                        whGuid: wh.guid,
                        dateFrom: dayjs(wh.dateFrom).format(DateFormat.toServerString),
                    })),
                }),
            );
            closeTemplatesModals();
        }
    };

    const resetControls = useCallback(() => {
        setApplyAll(false);
        setDateFrom(null);
        setData((prev) => prev.map((r) => ({ ...r, dateFrom: null })));
    }, []);

    return (
        <Modal
            className={classNames(cls.MerchandisingApplyScheduleModal, {}, [className])}
            width={700}
            {...otherProps}
            onOk={handleOk}
            afterClose={resetControls}
        >
            <Flex gap={20} vertical>
                <span className={cls.modalTitle}>
                    Шаблон <span>{selectedTemplate?.name}</span> будет применён для:
                </span>

                <Table<IApplyDataItem>
                    rowKey="guid"
                    columns={columns}
                    dataSource={data}
                    pagination={false}
                    scroll={{ y: 500 }}
                />

                {isError && (
                    <div className={cls.error}>
                        Выберите дату для всех строк или задайте общую дату
                    </div>
                )}

                <Flex gap={12} align="center">
                    <Checkbox
                        className={cls.bigCheckbox}
                        checked={applyAll}
                        onChange={onToggleApplyAll}
                    >
                        <span className={cls.bigCheckboxText}>Применить для всех с</span>
                    </Checkbox>

                    <DatePicker
                        value={dateFrom}
                        format="DD.MM.YYYY"
                        disabledDate={disabledDate}
                        disabled={!applyAll}
                        open={!applyAll ? false : undefined}
                        onChange={onChangeGlobalDate}
                        allowClear
                        defaultPickerValue={period}
                    />
                </Flex>
            </Flex>
        </Modal>
    );
};

export default memo(MerchandisingApplyTemplateModal);
