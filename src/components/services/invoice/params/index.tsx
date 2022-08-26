import { Modal, Button, Tooltip, Form, DatePicker, Checkbox } from 'antd'
import { ReactComponent as ButtonOkIcon } from 'icons/button_ok.svg'
import './style.css'
import { IParamsInvoiceFormProps } from 'types'
import locale from 'antd/es/date-picker/locale/ru_RU'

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
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                props.applyParameters()
                                // props.setParametersVisible(false)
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
                labelCol={{ span: 7 }}
                form={props.form}
                layout="horizontal"
                size="small"
                hideRequiredMark
                initialValues={{
                    period: [
                        props.period.startDate.moment,
                        props.period.endDate.moment,
                    ],
                    error: true,
                }}
            >
                <Form.Item name="period" label="Период поступления">
                    <DatePicker.RangePicker
                        className="range-picker"
                        format="DD.MM.YYYY"
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => trigger.parentElement}
                        onChange={props.datePickerOnChangeHandler}
                    />
                </Form.Item>
                <Form.Item name="paymentPeriod" label="Период оплаты">
                    <DatePicker.RangePicker
                        className="range-picker"
                        format="DD.MM.YYYY"
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => trigger.parentElement}
                        onChange={props.datePaymentPickerOnChangeHandler}
                    />
                </Form.Item>
                <Form.Item
                    name="error"
                    label="С ошибками"
                    valuePropName="checked"
                >
                    <Checkbox></Checkbox>
                </Form.Item>
            </Form>
        </Modal>
    )
}
