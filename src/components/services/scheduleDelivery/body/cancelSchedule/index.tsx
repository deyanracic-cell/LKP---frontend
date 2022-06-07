import { Button, DatePicker, Form, Modal, Space, Spin, Input } from "antd"
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import { ICancelScheduleProps } from "types"
import locale from 'antd/es/date-picker/locale/ru_RU'
import moment, { Moment } from 'moment'
const { TextArea } = Input;

export const ModalCancelScheduleDelivery: React.FC<ICancelScheduleProps> = (props) => {
    const closeModal = () => {
        props.setVisible(false) 
        props.form.resetFields()
    }

    return (
        <Modal
            className="modal"
            width="600px"
            bodyStyle={{ overflowY: 'auto' }}
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title="Отключение графика поставки"
            visible={props.visible}
            onCancel={closeModal}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button className="red" key={'close'} onClick={closeModal}>
                        <ButtonCancelWhiteIcon />
                        <span style={{ marginLeft: '10px' }}>Отмена</span>
                    </Button>
                    <Button
                        className="primary"
                        key={'save'}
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
                >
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
