import { Button, DatePicker, Form, Modal, Space, Spin, Input, Select } from "antd"
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import { ICancelScheduleProps, IOptions, IValue } from "types"
import locale from 'antd/es/date-picker/locale/ru_RU'
import moment, { Moment } from 'moment'
import { Fragment } from "react"
import _ from "lodash"
const { Option } = Select
const { TextArea } = Input;

export const ModalCancelScheduleDelivery: React.FC<ICancelScheduleProps> = (props) => {

    return (
        <Modal
            className="modal"
            width="600px"
            bodyStyle={{ overflowY: 'auto' }}
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender 
            title="Отключение графика поставки"
            visible={props.visible}
            onCancel={props.closeModal}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button className="red" key='close' onClick={props.closeModal}>
                        <ButtonCancelWhiteIcon />
                        <span style={{ marginLeft: '10px' }}>Отмена</span>
                    </Button>
                    <Button
                        className="primary"
                        key='save'
                        onClick={() => props.applyParameters()}
                    >
                        <ButtonOkWhiteIcon />
                        <span style={{ marginLeft: '10px' }}>Подтвердить</span>
                    </Button>
                </Space>
            }
        >
            <Spin spinning={props.loading} delay={300}>
                <Form
                    labelCol={{ span: 8 }}
                    form={props.form}
                    layout="horizontal"
                    size="small"
                    initialValues={{
                        formats: props.stateCommon.availableFormats,
                        cities: props.stateCommon.availableCities
                    }}
                >
                    {_.isEmpty(props.rowDelete) ?
                            <Fragment>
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
                                        allowClear={true}
                                        filterOption={(
                                            input: string,
                                            option: { children: string } | undefined
                                        ) =>
                                            option
                                                ? option.children
                                                        .toLowerCase()
                                                        .indexOf(
                                                            input.toLowerCase()
                                                        ) >= 0
                                                : false
                                        }
                                        onChange={(value: string | string[]) => {
                                            //@ts-ignore
                                            if (value.includes('all')) {
                                                let fr =
                                                    props.stateCommon.availableFormats.map(
                                                        (param) => param.id
                                                    )
                                                props.setFormatsParamsValue(fr)
                                                props.form.setFieldsValue({
                                                    formats: fr,
                                                })
                                            } else {
                                                props.setFormatsParamsValue(value)
                                            }
                                        }}
                                    >
                                        <Option value="all">Выбрать всё</Option>
                                        {props.stateCommon.availableFormats.map(
                                            (param: IValue) => (
                                                <Option
                                                    key={param.id}
                                                    value={param.id}
                                                >
                                                    {param.id
                                                        ? param.value
                                                        : 'Формат не настроен'}
                                                </Option>
                                            )
                                        )}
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
                                        allowClear={true}
                                        filterOption={(
                                            input: string,
                                            option: { children: string } | undefined
                                        ) =>
                                            option
                                                ? option.children
                                                        .toLowerCase()
                                                        .indexOf(
                                                            input.toLowerCase()
                                                        ) >= 0
                                                : false
                                        }
                                        onChange={(value: string | string[]) => {
                                            //@ts-ignore
                                            if (value.includes('all')) {
                                                let fr =
                                                    props.stateCommon.availableCities.map(
                                                        (param: IValue) => param.id
                                                    )
                                                props.setCitiesParamsValue(fr)
                                                props.form.setFieldsValue({
                                                    cities: fr,
                                                })
                                            } else {
                                                props.setCitiesParamsValue(value)
                                            }
                                        }}
                                    >
                                        <Option value="all">Выбрать всё</Option>
                                        {props.stateCommon.availableCities.map(
                                            (param: IValue) => (
                                                <Option
                                                    key={param.id}
                                                    value={param.id}
                                                >
                                                    {param.id
                                                        ? param.value
                                                        : 'Город неопределен'}
                                                </Option>
                                            )
                                        )}
                                    </Select>
                                </Form.Item>
                                <Form.Item
                                    name="stores"
                                    label="Магазины"
                                    rules={[{ required: true, message: '' }]}
                                >
                                    <Select
                                        mode="multiple"
                                        maxTagCount="responsive"
                                        placeholder="Укажите магазины"
                                        allowClear={true}
                                        optionFilterProp="children"
                                        filterOption={(
                                            input: string,
                                            option: { children: string } | undefined
                                        ) =>
                                            option
                                                ? option.children
                                                        .toLowerCase()
                                                        .indexOf(
                                                            input.toLowerCase()
                                                        ) >= 0
                                                : false
                                        }
                                        onChange={(value: string | string[]) => {
                                            //@ts-ignore
                                            if (value.includes('all')) {
                                                let fr = props.filterStores.map(
                                                    (param: IValue) => param.id
                                                )
                                                // props.setCheckStoresValue(fr)
                                                props.form.setFieldsValue({
                                                    store: fr,
                                                })
                                            } else {
                                                // props.setCheckStoresValue(value)
                                            }
                                        }}
                                    >
                                        <Option value="all">Выбрать всё</Option>
                                        {props.filterStores.map((param: IValue) => (
                                            <Option key={param.id} value={param.id}>
                                                {param.value}
                                            </Option>
                                        ))}
                                    </Select>
                                </Form.Item>
                                <Form.Item
                                    name="waresGroup"
                                    label="Товарная группа"
                                    rules={[{ required: true, message: '' }]}
                                >
                                    <Select
                                        // mode="multiple"
                                        maxTagCount="responsive"
                                        placeholder="Укажите товарные группы"
                                        allowClear={true}
                                        optionFilterProp="children"
                                        showSearch
                                        filterOption={(
                                            input: string,
                                            option: { children: string } | undefined
                                        ) =>
                                            option
                                                ? option.children
                                                        .toLowerCase()
                                                        .indexOf(
                                                            input.toLowerCase()
                                                        ) >= 0
                                                : false
                                        }
                                    >
                                        {props.stateCommon.availableWaresGroups.map(
                                            (param: IOptions) => (
                                                <Option
                                                    key={param.id}
                                                    value={param.id}
                                                >
                                                    {param.value}
                                                </Option>
                                            )
                                        )}
                                    </Select>
                                </Form.Item>
                                <Form.Item
                                    name="producer"
                                    label="Производитель"
                                    rules={[{ required: true, message: '' }]}
                                >
                                    <Select
                                        // mode="multiple"
                                        maxTagCount="responsive"
                                        placeholder="Укажите производителя"
                                        optionFilterProp="children"
                                        allowClear={true}
                                        showSearch
                                        filterOption={(
                                            input: string,
                                            option: { children: string } | undefined
                                        ) =>
                                            option
                                                ? option.children
                                                        .toLowerCase()
                                                        .indexOf(
                                                            input.toLowerCase()
                                                        ) >= 0
                                                : false
                                        }
                                    >
                                        {props.stateCommon.availableProducers.map(
                                            (param: IOptions) => (
                                                <Option
                                                    key={param.id}
                                                    value={param.id}
                                                >
                                                    {param.value}
                                                </Option>
                                            )
                                        )}
                                    </Select>
                                </Form.Item>
                                <Form.Item
                                    name="tempMode"
                                    label={<span>&deg;Т режим</span>}
                                    rules={[{ required: true, message: '' }]}
                                >
                                    <Select
                                        mode="multiple"
                                        maxTagCount="responsive"
                                        placeholder="Укажите температурные режимы"
                                        optionFilterProp="children"
                                        allowClear={true}
                                        filterOption={(
                                            input: string,
                                            option: { children: string } | undefined
                                        ) =>
                                            option
                                                ? option.children
                                                        .toLowerCase()
                                                        .indexOf(
                                                            input.toLowerCase()
                                                        ) >= 0
                                                : false
                                        }
                                        onChange={(value: string | string[]) => {
                                            //@ts-ignore
                                            if (value.includes('all')) {
                                                let fr =
                                                    props.stateCommon.availableTempModes.map(
                                                        (param: IOptions) => param.id
                                                    )
                                                props.form.setFieldsValue({
                                                    tempMode: fr,
                                                })
                                            }
                                        }}
                                    >
                                        <Option value="all">Выбрать всё</Option>
                                        {props.stateCommon.availableTempModes.map(
                                            (param: IOptions) => (
                                                <Option
                                                    key={param.id}
                                                    value={param.id}
                                                >
                                                    {param.value}
                                                </Option>
                                            )
                                        )}
                                    </Select>
                                </Form.Item>
{/*                             
                            <Form.Item
                                name="sending"
                                label="Способ отправки"
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    placeholder="Укажите способ отправки"
                                    allowClear={true}
                                >
                                    {props.sending.map((param: IValue) => (
                                        <Option key={param.id} value={param.id}>
                                            {param.value}
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item> */}
                        </Fragment>
                        :
                        ''}
                    <Form.Item
                        name="dateFrom"
                        label="Отключить график с"
                        rules={[
                            { required: true, message: '' }
                        ]}
                    >
                        <DatePicker
                            format="DD.MM.YYYY"
                            size="small"
                            style={{ width: '100%' }}
                            locale={locale}
                            disabledDate={(currentDate: Moment) => {
                                return (
                                    currentDate < moment().startOf('day')
                                )
                            }}
                        />
                    </Form.Item>
                    <Form.Item
                        name="comment"
                        label="Причины отключения"
                        rules={[{ required: true, message: '' }]}
                    >
                        <TextArea rows={4} style={{resize: "none"}}/>
                        
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    )
}
