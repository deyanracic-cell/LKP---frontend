import { RuleObject } from "antd/es/form"
import { REQUIRED_FIELDS_USER } from "const/constants"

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
