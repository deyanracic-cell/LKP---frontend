import { Modal, Form, Spin } from "antd"
import { IOutsourcingEmployeeAddComponentProps } from "types"
import { TitleModal } from "components/ui/titleModal/titleModal"
import "./styles.css"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ReactComponent as ModalCloseIcon } from "icons/cancel.svg"
import { memo } from "react"
import { UploadPhoto } from "./photo"
import { OutsourcingEmployeeAddOtherItems } from "./addOtherItems"

export const OutsourcingEmployeeAddComponent: React.FC<IOutsourcingEmployeeAddComponentProps> =
    memo((props) => {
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
                title={<TitleModal text={props.title} />}
                open={props.visible}
                onCancel={props.close}
                footer={null}
                closeIcon={<ModalCloseIcon />}
            >
                <Form
                    labelCol={{ span: 7 }}
                    form={props.form}
                    layout="horizontal"
                    size="small"
                    onFinish={async () => {
                        // return await props.applyParameters()
                        return props.applyParameters()
                    }}
                >
                    <Spin spinning={props.loading} delay={300}>
                        <Form.Item className="OutsourcingEmployeeAddComponent__item">
                            <UploadPhoto
                                isEdit={
                                    props.title === "Редактирование сотрудника"
                                }
                                visible={props.visible}
                                setEmployeePhoto={props.setEmployeePhoto}
                                employeePhoto={props.employeePhoto}
                                disabled={
                                    props.formItemRevision?.fileData || false
                                }
                            />
                        </Form.Item>
                        <OutsourcingEmployeeAddOtherItems
                            form={props.form}
                            formItemRevision={props.formItemRevision}
                            listCities={props.listCities}
                        />
                        <div className="OutsourcingEmployeeAddComponent__footer">
                            <ButtonDashed text="Отмена" onClick={props.close} />
                            <BaseButton
                                text="Сохранить"
                                type="submit"
                                disabled={props.loading}
                            />
                        </div>
                    </Spin>
                </Form>
            </Modal>
        )
    })
