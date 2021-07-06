import React from 'react'
import { Modal, Button, Tooltip, DatePicker, Form } from 'antd'
import { ReactComponent as ButtonOkIcon } from 'icons/button_ok.svg'
import './style.css'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { ParametersPenaltyRegistryFormPropsType } from 'types'

function ParametersPenaltyRegistryForm(
    props: ParametersPenaltyRegistryFormPropsType
) {
    return (
        <Modal
            className="modal"
            title={
                <div>
                    ОТБОРЫ
                    <Tooltip title="Применить" key="ok">
                        <Button
                            className="button-ok"
                            icon={<ButtonOkIcon />}
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                props.applyParameters()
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
                form={props.form}
                layout="horizontal"
                size="small"
                hideRequiredMark
                initialValues={{
                    period: [
                        props.period.startDate.moment,
                        props.period.endDate.moment,
                    ],
                }}
            >
                <Form.Item name="period" label="Период">
                    <DatePicker.RangePicker
                        className="range-picker"
                        format="DD.MM.YYYY"
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => trigger.parentElement}
                        onChange={props.datePickerOnChangeHandler}
                    />
                </Form.Item>
            </Form>
        </Modal>
    )
}

export default ParametersPenaltyRegistryForm
