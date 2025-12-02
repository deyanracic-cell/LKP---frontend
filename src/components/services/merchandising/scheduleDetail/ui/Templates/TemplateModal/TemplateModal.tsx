import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Card, Flex, Form, FormInstance, Input, Modal, Spin, Table } from 'antd';
import { useGetMerchandisingTemplateByGUID } from 'api/merchandisingScheduleTemlates/api';
import {
    FillingMethodEnum,
    IMerchandisingScheduleTemplateDetail,
} from 'api/merchandisingScheduleTemlates/types';
import { Dayjs } from 'dayjs';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { IRootState } from 'redux/reducers/state';
import { classNames } from 'utils/classNames/classNames';

import { TimeMaskPicker } from '../../../../../../ui/TimeMaskPicker/TimeMaskPicker';
import { TitleModal } from '../../../../../../ui/titleModal/titleModal';
import { TemplateFillModes } from '../TemplateFillModes/TemplateFillModes';
import {
    createWeekDays,
    transformTemplateFromApi,
    transformTemplatesColumnsToApi,
} from '../TemplateTable/helpers/templateHelpers';
import { ITemplateColumn } from '../TemplateTable/types';
import { DayNumberContainer } from '../TemplateTable/ui/DayNumber/DayNumberContainer';

import cls from './TemplateModal.module.scss';

interface TemplateModalProps {
    className?: string;
    visible: boolean;
    onClose: () => void;
    isEdit: boolean;
    onSave: ({
        payload,
        openTemplatesModal,
    }: {
        payload: IMerchandisingScheduleTemplateDetail;
        openTemplatesModal?: boolean;
    }) => void;
    selectedTemplate: IMerchandisingScheduleTemplateDetail | undefined;
    isLoading?: boolean;
    form: FormInstance;
    onDelete?: () => void;
}

const createColumnsByFillMode = (fillMode: FillingMethodEnum) => {
    if (fillMode === FillingMethodEnum.BY_CUSTOM_CYCLES) {
        return [];
    }
    return createWeekDays();
};

export const TemplateModal = ({
    className,
    visible,
    onClose,
    isEdit,
    onSave,
    selectedTemplate,
    isLoading,
    form,
    onDelete,
}: TemplateModalProps) => {
    const close = useCallback(() => {
        onClose();
    }, [onClose]);

    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);

    const [fillMode, setFillMode] = useState<FillingMethodEnum>(FillingMethodEnum.BY_WEEKS);

    const isModeByWeek = useMemo(() => fillMode === FillingMethodEnum.BY_WEEKS, [fillMode]);
    const [dataSource, setDataSource] = useState(() => createColumnsByFillMode(fillMode));

    const onChangeFillMode = (value: FillingMethodEnum) => {
        setFillMode(value);
        setDataSource(createColumnsByFillMode(value)); // обновляем таблицу при смене режима
    };

    const { data: template } = useGetMerchandisingTemplateByGUID(
        { supplierId, guid: selectedTemplate?.guid },
        {
            skip: !visible || !isEdit || !supplierId || !selectedTemplate?.guid,
            refetchOnMountOrArgChange: true,
        },
    );

    useEffect(() => {
        if (template) {
            const { name, fillingMethod, workSchedule } = template.data;
            form.setFieldsValue({
                name,
                fillingMethod,
            });
            setFillMode(fillingMethod);

            setDataSource(transformTemplateFromApi(workSchedule, fillingMethod));
        }
    }, [form, template]);

    useEffect(() => {
        if (visible && !isEdit) {
            // Сбрасываем форму
            form.resetFields();

            // Ставим дефолтный способ заполнения
            form.setFieldsValue({
                fillingMethod: FillingMethodEnum.BY_WEEKS,
            });

            // Сбрасываем локальный стейт
            setFillMode(FillingMethodEnum.BY_WEEKS);
            setDataSource(createColumnsByFillMode(FillingMethodEnum.BY_WEEKS));
        }
    }, [visible, isEdit, form]);

    const getDayColumnTitle = useCallback(() => {
        return fillMode === FillingMethodEnum.BY_WEEKS ? 'День недели' : 'Номер дня';
    }, [fillMode]);

    const handleDeleteRow = useCallback((index: number) => {
        setDataSource((prev) => {
            const newData = [...prev];
            newData.splice(index, 1);
            // Переиндексация dayNumber
            return newData.map((item, i) => ({
                ...item,
                dayNumber: i,
            }));
        });
    }, []);

    const handleChangeField = useCallback(
        (index: number, field: 'start' | 'end', value: Dayjs | null) => {
            setDataSource((prev) => {
                const updated = [...prev];
                updated[index] = {
                    ...updated[index],
                    [field]: value,
                };
                return updated;
            });
        },
        [],
    );

    const templateColumns = [
        {
            title: getDayColumnTitle(),
            dataIndex: 'dayNumber',
            key: 'dayNumber',
            width: 40,
            render: DayNumberContainer({
                isModeWeekday: isModeByWeek,
                onDelete: handleDeleteRow,
            }),
        },
        {
            title: 'Начало работы',
            dataIndex: 'start',
            key: 'start',
            width: 140,
            render: (value: Dayjs | null, _record: ITemplateColumn, index: number) => (
                <TimeMaskPicker
                    value={value}
                    onChange={(e) => handleChangeField(index, 'start', e)}
                />
            ),
        },
        {
            title: 'Окончание работы',
            dataIndex: 'end',
            key: 'end',
            width: 140,
            render: (value: Dayjs | null, _record: ITemplateColumn, index: number) => (
                <TimeMaskPicker
                    value={value}
                    onChange={(e) => handleChangeField(index, 'end', e)}
                />
            ),
        },
    ];

    const onClickAddRow = useCallback(() => {
        setDataSource((prev) => {
            const nextDayNumber = prev.length + 1;

            return [
                ...prev,
                {
                    dayNumber: nextDayNumber,
                    start: null,
                    end: null,
                },
            ];
        });
    }, []);

    const save = useCallback(async () => {
        try {
            await form.validateFields();

            const payload: IMerchandisingScheduleTemplateDetail = {
                name: form.getFieldValue('name'),
                fillingMethod: fillMode,
                workSchedule: transformTemplatesColumnsToApi(dataSource),
                supplierId,
            };

            if (selectedTemplate) {
                payload.guid = selectedTemplate.guid;
            }

            onSave({
                payload,
            });
        } catch (error) {
            //
        }
    }, [dataSource, fillMode, form, onSave, selectedTemplate, supplierId]);

    const modalTitle = useMemo(() => {
        const text = isEdit ? 'Редактирование шаблона' : 'Создание шаблона';
        return <TitleModal text={text} />;
    }, [isEdit]);

    const deleteTemplate = useCallback(async () => {
        onDelete?.();
    }, [onDelete]);

    return (
        <Modal
            className={classNames(cls.TemplateModal, {}, ['modal', className])}
            width="700px"
            centered
            keyboard={false}
            maskClosable={false}
            title={modalTitle}
            open={visible}
            onCancel={close}
            footer={null}
            closeIcon={<ModalCloseIcon />}
            zIndex={700}
            styles={{
                body: {
                    maxHeight: '70vh',
                    overflowY: 'auto',
                    paddingRight: 20,
                },
            }}
            style={{ maxWidth: 'initial' }}
            destroyOnHidden
        >
            <Spin spinning={!!isLoading} size="large">
                <Form size="small" className={cls.form} form={form}>
                    <Form.Item
                        label="Наименование"
                        layout="vertical"
                        name="name"
                        rules={[{ required: true }]}
                    >
                        <Input />
                    </Form.Item>

                    <Card>
                        <div className={cls.card}>
                            <Form.Item
                                name="fillingMethod"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Выберите способ заполнения графика',
                                    },
                                ]}
                            >
                                <TemplateFillModes value={fillMode} onChange={onChangeFillMode} />
                            </Form.Item>

                            <div>
                                <h3>Расписание работы:</h3>

                                <div className={cls.scheduleWork}>
                                    {!isModeByWeek && (
                                        <Button
                                            style={{ alignSelf: 'start' }}
                                            onClick={onClickAddRow}
                                        >
                                            Добавить
                                        </Button>
                                    )}

                                    <Table
                                        bordered
                                        rowKey="dayNumber"
                                        dataSource={dataSource}
                                        scroll={{ x: 'max-content' }}
                                        columns={templateColumns}
                                        pagination={false}
                                        rowHoverable={false}
                                    />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Flex gap={20} justify="space-between">
                        <Button size="middle" onClick={close}>
                            Отмена
                        </Button>

                        {isEdit && (
                            <Button size="middle" onClick={deleteTemplate} type="primary" danger>
                                Удалить
                            </Button>
                        )}

                        <Button
                            style={{ marginLeft: 'auto' }}
                            size="middle"
                            className="green completingApplication__update"
                            onClick={() => save()}
                        >
                            Сохранить
                        </Button>
                    </Flex>
                </Form>
            </Spin>
        </Modal>
    );
};
