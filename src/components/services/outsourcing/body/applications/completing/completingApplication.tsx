/* eslint-disable */

import { Button, DatePicker, Flex, Form, Row, Select, Space } from "antd"
import locale from "antd/es/date-picker/locale/ru_RU"
import { FormInstance } from "antd/lib"
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button-ok-white.svg"
import { ICommon } from "types"
import "./styles.css"
import { inputContainOption } from "../../../../../../modules/antd/utils"
interface ICompletingApplicationComponentProps {
    stateCommon: ICommon
    form: FormInstance<any>
    setCheckStoresValue: (value: any) => void
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    applyParameters: () => void
    sendCompletedWorkLoading: boolean
    updateApplicationTable: () => void
}
const { Option } = Select

export const CompletingApplicationComponent: React.FC<
    ICompletingApplicationComponentProps
> = (props) => {
    return (
        <Form
            form={props.form}
            className="completingApplication"
            onFinish={() => {
                return props.applyParameters()
            }}
            labelCol={{ span: 6 }}
            layout="horizontal"
            size="small"
        >
            <Flex
                gap="small"
                justify="center"
                className="completingApplication__container"
                wrap="wrap"
            >
                <Form.Item
                    name="period"
                    label={
                        <p className="completingApplication__label">Период</p>
                    }
                    className="completingApplication__item"
                >
                    <DatePicker.RangePicker
                        className="completingApplication__rangePicker"
                        format="DD.MM.YYYY"
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => trigger.parentElement}
                        onChange={props.datePickerOnChangeHandler}
                    />
                </Form.Item>
                <Form.Item
                    name="stores"
                    label={
                        <p className="completingApplication__label">Магазины</p>
                    }
                    className="completingApplication__item"
                >
                    <Select
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите магазины"
                        optionFilterProp="children"
                        allowClear={true}
                        onChange={(value: string | string[]) => {
                            if (value.includes("all")) {
                                let fr = props.stateCommon.filterStores.map(
                                    (param) => param.id
                                )
                                props.setCheckStoresValue(fr)
                                props.form.setFieldsValue({
                                    stores: fr,
                                })
                            } else {
                                props.setCheckStoresValue(value)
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
                <Button
                    className="green completingApplication__update"
                    size="middle"
                    htmlType="button"
                    style={{ marginLeft: "3px" }}
                    onClick={props.updateApplicationTable}
                >
                    Обновить заявки
                </Button>
                <Button
                    className="red completingApplication__btnFinish"
                    size="middle"
                    htmlType="submit"
                    style={{ marginLeft: "3px" }}
                    loading={props.sendCompletedWorkLoading}
                >
                    <Space>
                        <ButtonOkWhiteIcon />
                        Оповестить о завершении назначения
                    </Space>
                </Button>
            </Flex>
        </Form>
    )
}
