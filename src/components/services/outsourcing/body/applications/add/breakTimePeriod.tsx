/* eslint-disable */

import { Modal, Button, Form, Spin, Space, InputNumber } from "antd"
import { IOutsourcingBreakTimePeriodComponentProps } from "types"
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg"
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button_cancel_white.svg"
import dayjs from "dayjs"

export const OutsourcingBreakTimePeriodComponent: React.FC<
    IOutsourcingBreakTimePeriodComponentProps
> = (props) => {
    const hours = dayjs(props.addDayRecord?.timeEnd, "HH:mm").diff(
        dayjs(props.addDayRecord?.timeStart, "HH:mm"),
        "hours"
    )
    return (
        <Modal
            className="modal break-time-period"
            width={300}
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={"Разбить временной отрезок"}
            open={props.visible}
            onCancel={props.close}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button className="red" key={"close"} onClick={props.close}>
                        <Space>
                            <ButtonCancelWhiteIcon />
                            Отмена
                        </Space>
                    </Button>
                    <Button
                        className="primary"
                        disabled={props.loading}
                        key={"save"}
                        onClick={() => props.applyParameters()}
                    >
                        <Space>
                            <ButtonOkWhiteIcon />
                            Подтвердить
                        </Space>
                    </Button>
                </Space>
            }
        >
            <Form
                labelCol={{ span: 12 }}
                // wrapperCol={{ span: 24 }}
                form={props.form}
                layout="horizontal"
                size="small"
                initialValues={{ rows: 1 }}
            >
                <Spin spinning={props.loading} delay={300}>
                    <Form.Item
                        noStyle
                        shouldUpdate={(prevValues, currentValues) =>
                            prevValues.rows !== currentValues.rows
                        }
                    >
                        {({ getFieldValue }) => (
                            <Form.Item label="Кол-во часов">
                                {getFieldValue("rows")
                                    ? Math.floor(hours / getFieldValue("rows"))
                                    : hours}
                            </Form.Item>
                        )}
                    </Form.Item>

                    <Form.Item
                        name="rows"
                        label="Кол-во строк"
                        rules={[{ required: true, message: "" }]}
                    >
                        <InputNumber min={1} max={hours} />
                    </Form.Item>
                </Spin>
            </Form>
        </Modal>
    )
}

// export const OutsourcingBreakTimePeriodComponent: React.FC<
//     IOutsourcingBreakTimePeriodComponentProps
// > = (props) => {
//     const hours = dayjs(props.addDayRecord.data?.timeEnd, 'HH:mm').diff(
//         dayjs(props.addDayRecord.data?.timeStart, 'HH:mm'),
//         'hours'
//     )
//     return (
//         <Modal
//             className="modal break-time-period"
//             width={300}
//             centered
//             keyboard={false}
//             maskClosable={false}
//             getContainer={false}
//             forceRender
//             title={'Разбить временной отрезок'}
//             open={props.visible}
//             onCancel={props.close}
//             footer={
//                 <Space direction="horizontal" size={2}>
//                     <Button className="red" key={'close'} onClick={props.close}>
//                         <Space>
//                             <ButtonCancelWhiteIcon />
//                             Отмена
//                         </Space>
//                     </Button>
//                     <Button
//                         className="primary"
//                         disabled={props.loading}
//                         key={'save'}
//                         onClick={() => props.applyParameters()}
//                     >
//                         <Space>
//                             <ButtonOkWhiteIcon />
//                             Подтвердить
//                         </Space>
//                     </Button>
//                 </Space>
//             }
//         >
//             <Form
//                 labelCol={{ span: 12 }}
//                 // wrapperCol={{ span: 24 }}
//                 form={props.form}
//                 layout="horizontal"
//                 size="small"
//                 initialValues={{ rows: 1 }}
//             >
//                 <Spin spinning={props.loading} delay={300}>
//                     <Form.Item
//                         noStyle
//                         shouldUpdate={(prevValues, currentValues) =>
//                             prevValues.rows !== currentValues.rows
//                         }
//                     >
//                         {({ getFieldValue }) => (
//                             <Form.Item label="Кол-во часов">
//                                 {getFieldValue('rows')
//                                     ? Math.floor(hours / getFieldValue('rows'))
//                                     : hours}
//                             </Form.Item>
//                         )}
//                     </Form.Item>

//                     <Form.Item
//                         name="rows"
//                         label="Кол-во строк"
//                         rules={[{ required: true, message: '' }]}
//                     >
//                         <InputNumber min={1} max={hours} />
//                     </Form.Item>
//                 </Spin>
//             </Form>
//         </Modal>
//     )
// }
