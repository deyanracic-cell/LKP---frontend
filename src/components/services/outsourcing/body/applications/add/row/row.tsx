/* eslint-disable */

import { IOutsourcingApplicationRowAddComponentProps } from "types"
import "./styles.css"
import { OutsourcingApplicationRowAddTableComponent } from "./rowTable"
import { OutsourcingApplicationRowAddFormComponent } from "./rowForm"
import { Button, Modal, Space } from "antd"
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button_cancel_white.svg"
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg"
import { OutsourcingApplicationLegendComponent } from "../../legend/legend"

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
                props.resetTableData()
                props.close()
            }}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button
                        className="red"
                        key={"close"}
                        onClick={() => {
                            props.resetTableData()
                            props.close()
                        }}
                    >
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
                        key={"save"}
                        onClick={() => {
                            props.applyParameters()
                            props.resetTableData()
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
                datePickerOnChangeHandler={props.datePickerOnChangeHandler}
                changeTableEmployee={props.changeTableEmployee}
            />
            <OutsourcingApplicationLegendComponent
                redText="не назначен"
                greenText="назначен"
            />
            <OutsourcingApplicationRowAddTableComponent
                columns={props.columns}
                newTableRows={props.newTableRows}
            />
        </Modal>
    )
}
