import { Dispatch, FC, memo, SetStateAction } from "react"
import { Modal, Form, Spin, FormInstance } from "antd"
import { IFormItemRevision, IValue } from "types"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ReactComponent as ModalCloseIcon } from "icons/cancel.svg"
import { UploadPhoto } from "./photo"
import { OutsourcingEmployeeAddOtherItems } from "./addOtherItems"
import "./styles.css"

interface IOutsourcingEmployeeAddComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance
    listCities: IValue[]
    title: string
    formItemRevision?: IFormItemRevision
    setEmployeePhoto: Dispatch<SetStateAction<string | null>>
    employeePhoto: string | null
}

export const OutsourcingEmployeeAddComponent: FC<IOutsourcingEmployeeAddComponentProps> =
    memo(
        ({
            visible,
            loading,
            close,
            applyParameters,
            form,
            listCities,
            title,
            formItemRevision,
            employeePhoto,
            setEmployeePhoto,
        }) => {
            return (
                <Modal
                    className="modal add-employee OutsourcingEmployeeAddComponent"
                    width="700px"
                    styles={{ body: { overflowY: "auto" } }}
                    centered
                    keyboard={false}
                    maskClosable={false}
                    getContainer={false}
                    forceRender
                    title={<TitleModal text={title} />}
                    open={visible}
                    onCancel={close}
                    footer={null}
                    closeIcon={<ModalCloseIcon />}
                >
                    <Form
                        labelCol={{ span: 7 }}
                        form={form}
                        layout="horizontal"
                        size="small"
                        onFinish={async () => applyParameters()}
                    >
                        <Spin spinning={loading} delay={300}>
                            <Form.Item className="OutsourcingEmployeeAddComponent__item">
                                <UploadPhoto
                                    isEdit={
                                        title === "Редактирование сотрудника"
                                    }
                                    visible={visible}
                                    setEmployeePhoto={setEmployeePhoto}
                                    employeePhoto={employeePhoto}
                                    disabled={
                                        formItemRevision?.fileData || false
                                    }
                                />
                            </Form.Item>
                            <OutsourcingEmployeeAddOtherItems
                                form={form}
                                formItemRevision={formItemRevision}
                                listCities={listCities}
                            />
                            <div className="OutsourcingEmployeeAddComponent__footer">
                                <ButtonDashed text="Отмена" onClick={close} />
                                <BaseButton
                                    text="Сохранить"
                                    type="submit"
                                    disabled={loading}
                                />
                            </div>
                        </Spin>
                    </Form>
                </Modal>
            )
        }
    )
