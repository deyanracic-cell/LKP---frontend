import { IOutsourcingApplicationRowAddComponentProps } from 'types'
import './styles.css'
import { OutsourcingApplicationRowAddTableComponent } from './rowTable'
import { OutsourcingApplicationRowAddFormComponent } from './rowForm'
import { Button, Modal, Space } from 'antd'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'

export const OutsourcingApplicationRowAddComponent: React.FC<
    IOutsourcingApplicationRowAddComponentProps
> = (props) => {
    return (
        <Modal
            className="modal application-add-employee"
            width="70%"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={`${props.addRowRecord.shop}: ${props.addRowRecord.direction}, ${props.addRowRecord.typeWork}, ${props.addRowRecord.gender}`}
            open={props.visible}
            onCancel={() => {
                props.close();
            }}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button className="red" key={'close'} onClick={() => {
                        props.close()
                    }}>
                        <Space>
                            <ButtonCancelWhiteIcon />
                            Отмена
                        </Space>
                    </Button>
                    <Button
                        className="primary"
                        disabled={
                            props.loading || props.isDisabledBtnSendEmployees
                        }
                        key={'save'}
                        onClick={() => {
                            props.applyParameters()
                        }}
                    >
                        <Space>
                            <ButtonOkWhiteIcon />
                            Сохранить
                        </Space>
                    </Button>
                </Space>
            }
        >
            <OutsourcingApplicationRowAddFormComponent
                form={props.form} 
                listEmployees={props.listEmployees} 
                stateOutsourcing={props.stateOutsourcing}
                datePickerOnChangeHandler={props.datePickerOnChangeHandler}
                changeTableEmployee={props.changeTableEmployee}
            />
            <OutsourcingApplicationRowAddTableComponent
                columns={props.columns}
                newTableRows={props.newTableRows}
            />
        </Modal>
    )
}