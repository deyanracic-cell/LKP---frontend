import { Dispatch, FC, SetStateAction } from 'react';

import { DatePicker, Form, FormInstance, Modal, Select, Tooltip } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { Spin } from 'antd/lib';
import { DefaultOptionType } from 'antd/lib/select';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { TitleModal } from 'components/ui/titleModal/titleModal';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { inputContainOption } from 'modules/antd/utils';
import { DatePickerOnChangeHandlerType, ICommon } from 'types';

import './style.css';

const { Option } = Select;

interface IModalParamsShopsComponentProps {
    form: FormInstance;
    parametersVisible: boolean;
    periodVisible: boolean;
    setParametersVisible: Dispatch<SetStateAction<boolean>>;
    applyParameters: () => void;
    setDefaultParameters: () => void;
    datePickerOnChangeHandler: DatePickerOnChangeHandlerType;
    stateCommon: ICommon;
    setFormatsParamsValue: Dispatch<SetStateAction<string[]>>;
    setCitiesParamsValue: Dispatch<SetStateAction<string[]>>;
    setCheckStoresValue: Dispatch<SetStateAction<string[]>>;
}

export const ModalParamsShopsComponent: FC<IModalParamsShopsComponentProps> = (props) => {
    return (
        <Modal
            forceRender
            className="modal ModalParamsShopsComponent"
            title={<TitleModal text="Фильтры" />}
            open={props.parametersVisible}
            onCancel={() => {
                props.setParametersVisible(false);
                props.setDefaultParameters();
            }}
            closeIcon={<ModalCloseIcon />}
            footer={
                <div className="ModalParamsShopsComponent__footer">
                    <Tooltip title="Применить" key="ok">
                        <BaseButton
                            text="Применить"
                            onClick={() => props.applyParameters()}
                            type="button"
                        />
                    </Tooltip>
                </div>
            }
        >
            <Form
                className="ModalParamsShopsComponent__form"
                labelCol={{ span: 5 }}
                form={props.form}
                layout="horizontal"
                size="small"
                requiredMark
            >
                <Spin size="small" spinning={props.stateCommon.loadingAvailableStores}>
                    {props.periodVisible && (
                        <Form.Item
                            name="period"
                            label={<p className="ModalParamsShopsComponent__subtitle">Период</p>}
                        >
                            <DatePicker.RangePicker
                                className="range-picker ModalParamsShopsComponent__rangePicker"
                                format="DD.MM.YYYY"
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={(trigger) => trigger.parentElement}
                                onChange={props.datePickerOnChangeHandler}
                            />
                        </Form.Item>
                    )}
                    <Form.Item
                        className="ModalParamsShopsComponent__item"
                        name="formats"
                        label={<p className="ModalParamsShopsComponent__subtitle">Форматы</p>}
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите форматы"
                            optionFilterProp="children"
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                props.setFormatsParamsValue(value);
                            }}
                            allowClear
                        >
                            {props.stateCommon.availableFormats.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id ? param.value : 'Формат не настроен'}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="ModalParamsShopsComponent__item"
                        name="cities"
                        label={<p className="ModalParamsShopsComponent__subtitle">Города</p>}
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите города"
                            optionFilterProp="children"
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                props.setCitiesParamsValue(value);
                            }}
                            allowClear
                        >
                            {props.stateCommon.availableCities.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id ? param.value : 'Город неопределен'}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="ModalParamsShopsComponent__item"
                        name="stores"
                        label={<p className="ModalParamsShopsComponent__subtitle">Магазины</p>}
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите магазины"
                            optionFilterProp="children"
                            allowClear
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                if (value.includes('all')) {
                                    const fr = props.stateCommon.filterStores.map(
                                        (param) => param.id,
                                    );
                                    props.setCheckStoresValue(fr);
                                    props.form.setFieldsValue({
                                        stores: fr,
                                    });
                                } else {
                                    props.setCheckStoresValue(value);
                                }
                            }}
                        >
                            <Option key="all" value="all">
                                Выбрать все
                            </Option>
                            {props.stateCommon.filterStores.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.value}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Spin>
            </Form>
        </Modal>
    );
};
