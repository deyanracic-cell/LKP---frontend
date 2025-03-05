import { ProFormInstance } from "@ant-design/pro-components"
import { CustomValidateErrorEntity } from "api/formSupplier/types"
import { openNotification } from "modules/common"

export const handleStepValidationMessage = (
    step: number,
    errorInfo: CustomValidateErrorEntity,
    actionType: "save" | "next" | "submit",
    formMapRef: React.MutableRefObject<
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        React.MutableRefObject<ProFormInstance<any> | undefined>[]
    >
) => {
    const errorField = errorInfo.errorFields?.[0]
    if (errorField) {
        formMapRef.current[step].current?.scrollToField(errorField.name, {
            behavior: "smooth",
            block: "center",
        })
    }
    switch (actionType) {
        case "save":
            openNotification(
                "error",
                "Ошибка",
                "Невозможно сохранить анкету, устраните ошибки"
            )
            break
        case "next":
            openNotification(
                "error",
                "Ошибка",
                "Невозможно перейти к следующему шагу, устраните ошибки"
            )
            break
        case "submit": {
            openNotification(
                "error",
                "Ошибка",
                "Невозможно зарегистрировать, устраните ошибки"
            )
            break
        }
        default:
            break
    }
}
