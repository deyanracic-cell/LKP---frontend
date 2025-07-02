import { FC } from "react"
import { FormInstance, Modal } from "antd"
import { ColumnsType } from "antd/es/table"
import type { TableProps as RcTableProps } from "rc-table/lib/Table"
import {
    IOutsourcingApplicationsTableRow,
    IOutsourcingEmployeesTableRow,
    ISelectedEmployees,
} from "api/outsourcing/types"
import { DatePickerOnChangeHandlerType } from "types"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ReactComponent as ModalCloseIcon } from "icons/cancel.svg"
import { OutsourcingApplicationRowAddTableComponent } from "./rowTable"
import { OutsourcingApplicationRowAddFormComponent } from "./rowForm"
import { OutsourcingApplicationLegendComponent } from "../../legend/legend"
import "./styles.css"

export interface IOutsourcingApplicationRowAddComponentProps {
    form: FormInstance
    listEmployees: IOutsourcingEmployeesTableRow[]
    addRowRecord: IOutsourcingApplicationsTableRow
    datePickerOnChangeHandler: DatePickerOnChangeHandlerType
    changeTableEmployee: (employees: ISelectedEmployees[]) => void
    columns: ColumnsType
    tableRows: RcTableProps["data"]
    visible: boolean
    isLoading: boolean
    close: () => void
    applyParameters: () => void
    isDisabledBtnSendEmployees: boolean
    resetTableData: () => void
}

export const OutsourcingApplicationRowAddComponent: FC<
    IOutsourcingApplicationRowAddComponentProps
> = ({
    form,
    listEmployees,
    addRowRecord,
    datePickerOnChangeHandler,
    changeTableEmployee,
    columns,
    tableRows,
    visible,
    isLoading,
    close,
    applyParameters,
    isDisabledBtnSendEmployees,
    resetTableData,
}) => {
    const closeRowAddModal = () => {
        resetTableData()
        close()
    }

    return (
        <Modal
            className="modal OutsourcingApplicationRowAddComponent"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={
                <TitleModal
                    text={`${addRowRecord.shop}: ${addRowRecord.direction}, ${addRowRecord.typeWork}, ${addRowRecord.gender}`}
                />
            }
            open={visible}
            closeIcon={<ModalCloseIcon />}
            onCancel={closeRowAddModal}
            footer={
                <div className="OutsourcingApplicationRowAddComponent__btns">
                    <ButtonDashed
                        width={200}
                        text="Отмена"
                        key="close"
                        onClick={closeRowAddModal}
                    />
                    <BaseButton
                        width={200}
                        type="button"
                        disabled={isLoading || isDisabledBtnSendEmployees}
                        key="save"
                        onClick={() => {
                            applyParameters()
                            resetTableData()
                        }}
                        text="Сохранить"
                    />
                </div>
            }
        >
            <OutsourcingApplicationRowAddFormComponent
                form={form}
                listEmployees={listEmployees}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                changeTableEmployee={changeTableEmployee}
            />
            <OutsourcingApplicationLegendComponent
                redText="не назначен"
                greenText="назначен"
            />
            <OutsourcingApplicationRowAddTableComponent
                columns={columns}
                tableRows={tableRows}
            />
        </Modal>
    )
}
