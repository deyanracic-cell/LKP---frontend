import { Modal, Button, Tooltip, Form, DatePicker, Checkbox } from "antd"
import { ReactComponent as ButtonOkIcon } from "icons/button_ok.svg"
import "./style.css"
import { DateFormat, IParamsInvoiceFormProps } from "types"
import locale from "antd/es/date-picker/locale/ru_RU"
import dayjs from "dayjs"

export const ParamsInvoiceForm: React.FC<IParamsInvoiceFormProps> = (
    props: IParamsInvoiceFormProps
) => {
    return (
        <Modal
            className="modal"
            forceRender
            title={
                <div>
                    ФИЛЬТРЫ
                    <Tooltip title="Применить" key="ok">
                        <Button
                            className="button-ok"
                            icon={<ButtonOkIcon />}
                            ghost
                            shape="circle"
                            onClick={() => {
                                props.applyParameters()
                                // props.setParametersVisible(false)
                            }}
                        />
                    </Tooltip>
                </div>
            }
            open={props.parametersVisible}
            onCancel={() => {
                props.setParametersVisible(false)
                props.setDefaultParameters()
            }}
            footer={null}
        >
            <Form
                labelCol={{ span: 7 }}
                form={props.form}
                layout="horizontal"
                size="small"
                hideRequiredMark
                initialValues={{
                    period: [
                        dayjs(props.period.startDate, DateFormat.toStringDD),
                        dayjs(props.period.endDate, DateFormat.toStringDD),
                    ],
                    error: true,
                }}
            >
                <Form.Item name="period" label="Период поступления">
                    <DatePicker.RangePicker
                        className="range-picker"
                        format={DateFormat.toStringDDDot}
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => {
                            return trigger.parentElement
                        }}
                        onChange={props.datePickerOnChangeHandler}
                    />
                </Form.Item>
                <Form.Item name="paymentPeriod" label="Период оплаты">
                    <DatePicker.RangePicker
                        className="range-picker"
                        format={DateFormat.toStringDDDot}
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => {
                            return trigger.parentElement
                        }}
                        onChange={props.datePaymentPickerOnChangeHandler}
                    />
                </Form.Item>
                <Form.Item
                    name="error"
                    label="С ошибками"
                    valuePropName="checked"
                >
                    <Checkbox />
                </Form.Item>
            </Form>
        </Modal>
    )
}
