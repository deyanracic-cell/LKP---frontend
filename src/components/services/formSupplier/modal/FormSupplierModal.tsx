import { Dispatch, FC, SetStateAction } from "react"
import { Button, Modal, Space, Typography } from "antd"
import dayjs from "dayjs"
import { useSelector } from "react-redux"
import { ExclamationCircleOutlined } from "@ant-design/icons"
import { formSupplierApi } from "api/formSupplier/api"
import { IFormSupplierEditRequest } from "api/formSupplier/types"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { userActions } from "redux/actions"
import "./styles.css"

const { Text } = Typography

interface IFormSupplierModalProps {
    isOpen: boolean
    cancelModal: Dispatch<SetStateAction<boolean>>
    statusCode: string
    statusName: string
    sentAt: string
}

export const STATUSES_THAT_CANNOT_BE_EDITED = ["2", "4", "6", "7"]
export const STATUSES_THAT_CAN_BE_EDITED = ["1", "3", "5", "8"]

const checkShowCanEditQuestionnaireButton = (
    status: string,
    sentAt: string
) => {
    if (
        status === "3" &&
        STATUSES_THAT_CAN_BE_EDITED.includes(status) &&
        sentAt
    ) {
        const sentDate = dayjs(sentAt)
        const now = dayjs()
        const diffInDays = now.diff(sentDate, "day")

        return diffInDays >= 90
    }

    return STATUSES_THAT_CAN_BE_EDITED.includes(status)
}

const FormSupplierModal: FC<IFormSupplierModalProps> = ({
    isOpen,
    cancelModal,
    statusCode,
    statusName,
    sentAt,
}) => {
    const dispatch = useAppDispatch()
    const [modal, contextHolder] = Modal.useModal()
    const userState = useSelector((state: IRootState) => state.user)
    const canEditQuestionnaire = checkShowCanEditQuestionnaireButton(
        statusCode,
        sentAt
    )

    const [changeQuestionnaireCanEdit] =
        formSupplierApi.endpoints.changeQuestionnaireCanEdit.useMutation()

    const handleClickEditQuestionnaireButton = async () => {
        try {
            const requestBody: IFormSupplierEditRequest = {
                email: userState.email || "",
                inn: userState.inn || "",
            }
            const response =
                await changeQuestionnaireCanEdit(requestBody).unwrap()

            dispatch(
                userActions.changeQuestionnaireCanEdit(
                    response.data.questionnaireCanEdit
                )
            )

            if (response) {
                modal.confirm({
                    title: "Редактирование анкеты доступно",
                    centered: true,
                    icon: <ExclamationCircleOutlined rev={undefined} />,
                    okText: "ОК",
                    cancelButtonProps: { style: { display: "none" } },
                    closable: false,
                    maskClosable: false,
                    keyboard: false,
                    onOk() {
                        cancelModal(false)
                    },
                    okButtonProps: {
                        style: { gridColumn: "1 / -1", justifySelf: "center" },
                    },
                })
            }
        } catch {
            /* empty */
        }
    }

    return (
        <>
            <Modal
                open={isOpen}
                closable={false}
                centered
                footer={null}
                onCancel={() => cancelModal(false)}
                width={400}
            >
                <div className="FormSupplierModal__wrapper">
                    {!canEditQuestionnaire ? (
                        <>
                            <Text strong className="FormSupplierModal__title">
                                Редактирование анкеты недоступно
                            </Text>
                            <Text className="FormSupplierModal__text">
                                {statusName}
                            </Text>
                            <Text className="FormSupplierModal__text2">
                                Дождитесь ответа
                            </Text>
                        </>
                    ) : (
                        <Text strong className="FormSupplierModal__title">
                            {statusName}
                        </Text>
                    )}

                    <Space
                        size="middle"
                        className="FormSupplierModal__space_buttons"
                    >
                        <Button
                            type="default"
                            onClick={() => cancelModal(false)}
                            className="FormSupplierModal__button_default"
                        >
                            Посмотреть анкету
                        </Button>
                        {canEditQuestionnaire && (
                            <Button
                                type="primary"
                                onClick={handleClickEditQuestionnaireButton}
                                className="FormSupplierModal__button_primary"
                            >
                                Редактировать
                            </Button>
                        )}
                    </Space>
                </div>
            </Modal>
            {contextHolder}
        </>
    )
}

export default FormSupplierModal
