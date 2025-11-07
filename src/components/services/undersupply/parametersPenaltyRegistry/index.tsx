/* eslint-disable */

import React, { FC } from 'react';
import { Modal, Tooltip, DatePicker, Form, Select, FormInstance } from 'antd';
import { ReactComponent as CloseIcon } from 'icons/cancel.svg';
import './style.css';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { DateFormat, ICommon, IOptions, PeriodTypeUndersupply } from 'types';
import { inputContainOption } from 'modules/antd/utils';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { TitleModal } from 'components/ui/titleModal/titleModal';
const { Option } = Select;

interface IParametersPenaltyRegistryFormProps {
    form: FormInstance;
    parametersVisible: boolean;
    onCloseFiltersModal: () => void;
    applyParameters: () => void;
    setDefaultParameters: () => void;
    period: PeriodTypeUndersupply;
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void;
    stateCommon: ICommon;
    setSegmentsParamsValue: (value: any) => void;
    setProducersParamsValue: (value: any) => void;
    setStoreFormatsParamsValue: (value: any) => void;
    setManagerSolutionsStatusParamsValue: (value: any) => void;
    setIsPromo: (value: boolean | null) => void;
    listPromo: { key: boolean; value: string }[];
    listManagerSolutionsStatus: { key: string; value: string }[];
}

export const ParametersPenaltyRegistryForm: FC<IParametersPenaltyRegistryFormProps> = (props) => {
    return (
        <Modal
            className="modal ParametersPenaltyRegistryForm"
            title={<TitleModal text="Отборы" />}
            open={props.parametersVisible}
            onCancel={() => {
                props.onCloseFiltersModal();
                props.setDefaultParameters();
            }}
            closeIcon={<CloseIcon />}
            footer={
                <Tooltip title="Применить фильтры" key="ok">
                    <BaseButton
                        text="Применить фильтры"
                        type="button"
                        onClick={() => {
                            props.applyParameters();
                            props.onCloseFiltersModal();
                        }}
                    />
                </Tooltip>
            }
        >
            <Form
                className="ParametersPenaltyRegistryForm"
                form={props.form}
                layout="vertical"
                size="small"
                hideRequiredMark
                initialValues={{
                    period: [props.period.startDate.dayjs, props.period.endDate.dayjs],
                }}
            >
                <Form.Item
                    name="period"
                    label={<p className="ParametersPenaltyRegistryForm__subtitle">Период</p>}
                    className="ParametersPenaltyRegistryForm__period"
                >
                    <DatePicker.RangePicker
                        className="range-picker ParametersPenaltyRegistryForm__range-picker"
                        format={DateFormat.toStringDDDot}
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => trigger.parentElement}
                        onChange={props.datePickerOnChangeHandler}
                    />
                </Form.Item>
                <Form.Item
                    name="producers"
                    label={<p className="ParametersPenaltyRegistryForm__subtitle">Производители</p>}
                >
                    <Select
                        className="ParametersPenaltyRegistryForm__select"
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите производителей"
                        optionFilterProp="children"
                        filterOption={(input: string, option: any) =>
                            inputContainOption(input, option)
                        }
                        onChange={(value: any) => {
                            props.setProducersParamsValue(value);
                        }}
                        allowClear={true}
                    >
                        {props.stateCommon.availableProducers.map((param: IOptions) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    name="segments"
                    label={<p className="ParametersPenaltyRegistryForm__subtitle">Сегменты</p>}
                >
                    <Select
                        className="ParametersPenaltyRegistryForm__select"
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите сегменты"
                        optionFilterProp="children"
                        filterOption={(input: string, option: any) =>
                            inputContainOption(input, option)
                        }
                        onChange={(value: any) => {
                            props.setSegmentsParamsValue(value);
                        }}
                        allowClear={true}
                    >
                        {props.stateCommon.availableWaresGroups.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    name="formats"
                    label={<p className="ParametersPenaltyRegistryForm__subtitle">Форматы</p>}
                    rules={[{ required: false, message: '' }]}
                >
                    <Select
                        className="ParametersPenaltyRegistryForm__select"
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите форматы"
                        optionFilterProp="children"
                        filterOption={(input: string, option: any) =>
                            inputContainOption(input, option)
                        }
                        onChange={(value: any) => {
                            props.setStoreFormatsParamsValue(value);
                        }}
                        allowClear={true}
                    >
                        {props.stateCommon.availableFormats.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.id ? param.value : 'Формат не настроен'}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    name="promo"
                    label={<p className="ParametersPenaltyRegistryForm__subtitle">Промо</p>}
                    rules={[
                        {
                            required: false,
                            message: 'Укажите промо',
                        },
                    ]}
                >
                    <Select
                        className="ParametersPenaltyRegistryForm__select"
                        allowClear={true}
                        placeholder="Укажите промо"
                        onChange={(value: string, optionData: any) => {
                            if (value === undefined) {
                                props.setIsPromo(null);
                            } else if (value) {
                                props.setIsPromo(true);
                            } else {
                                props.setIsPromo(false);
                            }
                        }}
                    >
                        {props.listPromo.map((param) => (
                            <Option key={param.value} value={param.key}>
                                {param.value}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    name="status"
                    label={<p className="ParametersPenaltyRegistryForm__subtitle">Статус</p>}
                    rules={[
                        {
                            required: false,
                            message: 'Укажите статус',
                        },
                    ]}
                >
                    <Select
                        className="ParametersPenaltyRegistryForm__select"
                        mode="multiple"
                        allowClear={true}
                        placeholder="Укажите статус"
                        onChange={(value: string, optionData: any) => {
                            props.setManagerSolutionsStatusParamsValue(value);
                        }}
                    >
                        {props.listManagerSolutionsStatus.map((param) => (
                            <Option key={param.key} value={param.key}>
                                {param.value}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
            </Form>
        </Modal>
    );
};
