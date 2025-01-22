/* eslint-disable */

import { Modal, Tooltip, Select, Form } from "antd"
import { IOptions, IParamsUndersupplyReportFormProps } from "types"
import { inputContainOption } from "modules/antd/utils"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TitleModal } from "components/ui/titleModal/titleModal"
import "./styles.css"
import { ReactComponent as CloseIcon } from "../../../../icons/cancel-icon.svg"

const { Option } = Select

export const ParamsUndersupplyReportForm: React.FC<
    IParamsUndersupplyReportFormProps
> = (props) => {
    return (
        <Modal
            forceRender
            className="modal ParamsUndersupplyReportForm"
            title={<TitleModal text="Фильтры" />}
            open={props.parametersVisible}
            onCancel={() => {
                props.setParametersVisible(false)
                props.setDefaultParameters()
            }}
            closeIcon={<CloseIcon />}
            footer={
                <Tooltip title="Применить фильтры" key="ok">
                    <BaseButton
                        text="Применить фильтры"
                        type="button"
                        onClick={() => {
                            props.refreshTableContent()
                            props.setParametersVisible(false)
                        }}
                    />
                </Tooltip>
            }
        >
            <Form
                className="ParamsUndersupplyReportForm__form"
                // labelCol={{ span: 6 }}
                form={props.form}
                layout="vertical"
                size="small"
                hideRequiredMark
                initialValues={{
                    // period: [
                    //     props.startDate.dayjs,
                    //     props.endDate.dayjs,
                    // ],
                    formats: props.formatsParamsValue
                        ? props.formatsParamsValue
                        : props.stateCommon.availableFormats.map(
                              (param) => param.id
                          ),
                    cities: props.citiesParamsValue
                        ? props.citiesParamsValue
                        : props.stateCommon.availableCities.map(
                              (param) => param.id
                          ),
                }}
            >
                {/* <Form.Item name="period" label="Период">
                        <RangePicker style={{width: '100%', marginLeft: 0 }}
                            format={'DD.MM.YYYY'}
                            onChange={props.datePickerOnChangeHandler}
                        />
                </Form.Item> */}
                <Form.Item
                    name="formats"
                    label={
                        <p className="ParametersTableSupplierForm__subtitle">
                            Форматы <span className="required_orange">*</span>
                        </p>
                    }
                    rules={[{ required: true, message: "" }]}
                >
                    <Select
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите форматы"
                        optionFilterProp="children"
                        filterOption={(input: string, option: any) =>
                            inputContainOption(input, option)
                        }
                        onChange={(value: any) => {
                            props.setFormatsParamsValue(value)
                        }}
                        allowClear={true}
                    >
                        {props.stateCommon.availableFormats.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.id ? param.value : "Формат не настроен"}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    name="cities"
                    label={
                        <p className="ParametersTableSupplierForm__subtitle">
                            Города <span className="required_orange">*</span>
                        </p>
                    }
                    rules={[{ required: true, message: "" }]}
                >
                    <Select
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите города"
                        optionFilterProp="children"
                        filterOption={(input: string, option: any) =>
                            inputContainOption(input, option)
                        }
                        onChange={(value: any) => {
                            props.setCitiesParamsValue(value)
                        }}
                        allowClear={true}
                    >
                        {props.stateCommon.availableCities.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.id ? param.value : "Город неопределен"}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    name="stores"
                    label={
                        <p className="ParametersTableSupplierForm__subtitle">
                            Магазины
                        </p>
                    }
                >
                    <Select
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите магазины"
                        optionFilterProp="children"
                        allowClear={true}
                        filterOption={(input: string, option: any) =>
                            inputContainOption(input, option)
                        }
                        onChange={(value: string | string[]) => {
                            if (value.includes("all")) {
                                let fr = props.stateCommon.filterStores.map(
                                    (param) => param.id
                                )
                                // props.setCheckStoresValue(fr)
                                props.form.setFieldsValue({
                                    stores: fr,
                                })
                            }
                            // else{
                            //     props.setCheckStoresValue(value)
                            // }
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
                <Form.Item
                    name="producers"
                    label={
                        <p className="ParametersTableSupplierForm__subtitle">
                            Производители
                        </p>
                    }
                >
                    <Select
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите производителей"
                        optionFilterProp="children"
                        filterOption={(input: string, option: any) =>
                            inputContainOption(input, option)
                        }
                        onChange={(value: any) => {
                            // props.setCitiesParamsValue(value)
                        }}
                        allowClear={true}
                    >
                        {props.stateCommon.availableProducers.map(
                            (param: IOptions) => (
                                <Option key={param.id} value={param.id}>
                                    {param.value}
                                </Option>
                            )
                        )}
                    </Select>
                </Form.Item>
                <Form.Item
                    name="segments"
                    label={
                        <p className="ParametersTableSupplierForm__subtitle">
                            Сегменты
                        </p>
                    }
                >
                    <Select
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите сегменты"
                        optionFilterProp="children"
                        filterOption={(input: string, option: any) =>
                            inputContainOption(input, option)
                        }
                        onChange={(value: any) => {
                            // props.setCitiesParamsValue(value)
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
            </Form>
        </Modal>
    )
}
