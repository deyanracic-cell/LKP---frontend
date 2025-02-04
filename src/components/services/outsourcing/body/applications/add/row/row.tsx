/* eslint-disable */

import { IOutsourcingApplicationRowAddComponentProps } from "types"
import "./styles.css"
import { OutsourcingApplicationRowAddTableComponent } from "./rowTable"
import { OutsourcingApplicationRowAddFormComponent } from "./rowForm"
import { Button, Modal, Space } from "antd"
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button_cancel_white.svg"
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg"
import { OutsourcingApplicationLegendComponent } from "../../legend/legend"
import { ReactComponent as ModalCloseIcon } from "icons/cancel-icon.svg"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"

export const OutsourcingApplicationRowAddComponent: React.FC<
    IOutsourcingApplicationRowAddComponentProps
> = (props) => {
    return (
        <Modal
            className="modal OutsourcingApplicationRowAddComponent"
            // width="70%"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={
                <TitleModal
                    text={`${props.addRowRecord.shop}: ${props.addRowRecord.direction}, ${props.addRowRecord.typeWork}, ${props.addRowRecord.gender}`}
                />
            }
            open={props.visible}
            closeIcon={<ModalCloseIcon />}
            onCancel={() => {
                props.resetTableData()
                props.close()
            }}
            footer={
                <div className="OutsourcingApplicationRowAddComponent__btns">
                    <ButtonDashed
                        width={200}
                        text="Отмена"
                        key="close"
                        onClick={() => {
                            props.resetTableData()
                            props.close()
                        }}
                    />
                    <BaseButton
                        width={200}
                        type="button"
                        disabled={
                            props.loading || props.isDisabledBtnSendEmployees
                        }
                        key="save"
                        onClick={() => {
                            props.applyParameters()
                            props.resetTableData()
                        }}
                        text="Сохранить"
                    />
                </div>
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
