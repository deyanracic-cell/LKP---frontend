import { Modal, Tooltip, Form, DatePicker, Checkbox } from "antd"
import "./style.css"
import { DateFormat, IParamsInvoiceFormProps } from "types"
import locale from "antd/es/date-picker/locale/ru_RU"
import dayjs from "dayjs"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ReactComponent as CloseIcon } from "../../../../icons/cancel-icon.svg"

export const ParamsInvoiceForm: React.FC<IParamsInvoiceFormProps> = (
    props: IParamsInvoiceFormProps
) => {
    return (
        <Modal
            className="modal ParamsInvoiceForm"
            forceRender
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
                            props.applyParameters()
                        }}
                    />
                </Tooltip>
            }
        >
            <Form
                labelCol={{ span: 8 }}
                form={props.form}
                layout="vertical"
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
                <Form.Item
                    className="ParamsInvoiceForm__formItem"
                    name="period"
                    label={
                        <p className="ParamsInvoiceForm__subtitle">
                            Период поступления
                        </p>
                    }
                >
                    <DatePicker.RangePicker
                        className="range-picker ParamsInvoiceForm__rangePicker"
                        format={DateFormat.toStringDDDot}
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => {
                            return trigger.parentElement
                        }}
                        onChange={props.datePickerOnChangeHandler}
                    />
                </Form.Item>
                <Form.Item
                    className="ParamsInvoiceForm__formItem"
                    name="paymentPeriod"
                    label={
                        <p className="ParamsInvoiceForm__subtitle">
                            Период оплаты
                        </p>
                    }
                >
                    <DatePicker.RangePicker
                        className="range-picker ParamsInvoiceForm__rangePicker"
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
                    className="ParamsInvoiceForm__formItem"
                    name="error"
                    label={
                        <p className="ParamsInvoiceForm__subtitle">
                            С ошибками
                        </p>
                    }
                    valuePropName="checked"
                >
                    <Checkbox />
                </Form.Item>
            </Form>
        </Modal>
    )
}
