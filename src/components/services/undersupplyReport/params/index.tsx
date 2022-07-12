import { Modal, Button, Tooltip, Select, Form } from 'antd'
import { ReactComponent as ButtonOkIcon } from 'icons/button_ok.svg'
import { IOptions, IParamsUndersupplyReportFormProps } from 'types'
import { inputContainOption } from 'modules/antd/utils'

const { Option } = Select

export const ParamsUndersupplyReportForm: React.FC<
    IParamsUndersupplyReportFormProps
> = (props) => {
    return (
        <Modal
            className="modal"
            title={
                <div>
                    ФИЛЬТРЫ
                    <Tooltip title="Применить" key="ok">
                        <Button
                            className="button-ok"
                            icon={<ButtonOkIcon />}
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                props.refreshTableContent()
                                props.setParametersVisible(false)
                            }}
                        />
                    </Tooltip>
                </div>
            }
            visible={props.parametersVisible}
            onCancel={() => {
                props.setParametersVisible(false)
                props.setDefaultParameters()
            }}
            footer={null}
        >
            <Form
                labelCol={{ span: 6 }}
                form={props.form}
                layout="horizontal"
                size="small"
                hideRequiredMark
                initialValues={{
                    // period: [
                    //     props.startDate.moment,
                    //     props.endDate.moment,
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
                    <ConfigProvider locale={ruRU}>
                        <RangePicker style={{width: '100%', marginLeft: 0 }}
                            format={'DD.MM.YYYY'}
                            onChange={props.datePickerOnChangeHandler}
                        />
                    </ConfigProvider>
                </Form.Item> */}
                <Form.Item
                    name="formats"
                    label="Форматы"
                    rules={[{ required: true, message: '' }]}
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
                                {param.id ? param.value : 'Формат не настроен'}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    name="cities"
                    label="Города"
                    rules={[{ required: true, message: '' }]}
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
                                {param.id ? param.value : 'Город неопределен'}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item name="stores" label="Магазины">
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
                            if (value.includes('all')) {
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
                <Form.Item name="producers" label="Производители">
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
                        {props.stateCommon.availableProducers.map((param: IOptions) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item name="segments" label="Сегменты">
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
