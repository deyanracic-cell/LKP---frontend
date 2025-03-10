import { RuleObject } from "antd/es/form"
import { REQUIRED_FIELDS_USER } from "const/constants"
import { ProFormInstance } from "@ant-design/pro-components"
import { CustomValidateErrorEntity } from "api/formSupplier/types"
import { openNotification } from "modules/common"

export const validationRules = {
    required: {
        required: REQUIRED_FIELDS_USER,
        message: "Поле обязательно для заполнения",
    },
}

export const validateAddress = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (/^[!?,./а-яА-ЯёЁ0-9\s]+$/.test(value)) {
        return Promise.resolve()
    }
    return Promise.reject(
        new Error(
            "Поле может содержать только русские буквы, цифры и знаки препинания"
        )
    )
}
export const validateOnlyRussianLetter = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (/^[а-яА-ЯёЁ\s]+$/.test(value)) {
        return Promise.resolve()
    }
    return Promise.reject(
        new Error("Поле может содержать только русские буквы")
    )
}

export const validatePhoneNumber = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (/^\d{10}$/.test(value)) {
        return Promise.resolve()
    }
    return Promise.reject(
        new Error("Номер телефон должен состоять из 10 цифр (без +7)")
    )
}

export const validateInn = (
    value: string,
    finishFunc?: (inn: string) => void
) => {
    let result = false
    if (!value) return Promise.resolve()
    else if (/[^0-9]/.test(value)) {
        return Promise.reject(new Error("ИНН может состоять только из цифр"))
    }
    const checkDigit = (inn: string, coefficients: number[]) => {
        let sum = 0
        for (let i = 0; i < coefficients.length; i += 1) {
            sum += coefficients[i] * Number(inn[i])
        }
        return (sum % 11) % 10
    }

    switch (value.length) {
        case 10:
            // eslint-disable-next-line no-case-declarations
            const n10 = checkDigit(value, [2, 4, 10, 3, 5, 9, 4, 6, 8])
            if (n10 === Number(value[9])) {
                result = true
            }
            break
        case 12:
            // eslint-disable-next-line no-case-declarations
            const n11 = checkDigit(value, [7, 2, 4, 10, 3, 5, 9, 4, 6, 8])
            // eslint-disable-next-line no-case-declarations
            const n12 = checkDigit(value, [3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8])
            if (n11 === Number(value[10]) && n12 === Number(value[11])) {
                result = true
            }
            break
        default:
            return Promise.reject(
                new Error(
                    "ИНН может состоять только из 10 (юр. лицо) или 11 (физ. лицо) цифр"
                )
            )
    }

    if (!result) {
        return Promise.reject(new Error("Неправильное контрольное число"))
    }
    if (finishFunc) finishFunc(value)
    return Promise.resolve()
}

export const validateUrl = (url: string): Promise<void> => {
    const urlRegex =
        /^(https?:\/\/)?([a-z0-9.-]+)\.([a-z]{2,})(:[0-9]{2,5})?(\/.*)?$/i
    if (!urlRegex.test(url)) {
        return Promise.reject(
            new Error(
                "Введите корректный адрес сайта. Пример: https://example.com"
            )
        )
    }
    return Promise.resolve()
}

export const validationStepMessage = (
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

export const validatePassword = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/[A-Z]/.test(value)) {
        return Promise.reject(
            new Error("Пароль должен содержать хотя бы одну заглавную букву")
        )
    } else if (!/[a-z]/.test(value)) {
        return Promise.reject(
            new Error("Пароль должен содержать хотя бы одну строчную букву")
        )
    } else if (!/[0-9]/.test(value)) {
        return Promise.reject(
            new Error("Пароль должен содержать хотя бы одну цифру")
        )
    } else if (!/[!@#$%^&*]/.test(value)) {
        return Promise.reject(
            new Error("Пароль должен содержать хотя бы один специальный символ")
        )
    } else if (/\s/.test(value)) {
        return Promise.reject(new Error("Пароль не должен содержать пробелы"))
    } else if (value.length < 8) {
        return Promise.reject(
            new Error("Пароль должен быть не менее 8 символов")
        )
    }
    return Promise.resolve()
}

export const validateConfirmPassword = (password: string) => {
    return (_: RuleObject, value: string) => {
        if (!value || password === value) {
            return Promise.resolve()
        }
        return Promise.reject(new Error("Пароли не совпадают"))
    }
}
