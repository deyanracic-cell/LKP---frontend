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
    employeeCard: {
        required: REQUIRED_FIELDS_USER,
        message: "Поле обязательно для заполнения",
    },
}

export const validateAddress = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (/^[!?,./а-яА-ЯёЁ0-9\s\-()IVXLCDMivxlcdm]+$/.test(value)) {
        return Promise.resolve()
    }
    return Promise.reject(
        new Error(
            "Поле может содержать только русские буквы, цифры, римские цифры и знаки"
        )
    )
}
export const validateOnlyRussianLetter = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (/^[-а-яА-ЯёЁ\s]+$/.test(value)) {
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
        new Error("Номер телефон должен состоять из 10 цифр(без +7)")
    )
}
export const validateMaskPhoneNumber = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (/^\+7 \d{3} \d{3} \d{2} \d{2}$/.test(value)) {
        return Promise.resolve()
    }
    return Promise.reject(new Error("Введите номер телефона(без +7)"))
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
                    "ИНН может состоять только из 10 (юр. лицо) или 12 (физ. лицо) цифр"
                )
            )
    }

    if (!result) {
        return Promise.reject(new Error("Неправильное контрольное число"))
    }
    if (finishFunc) finishFunc(value)
    return Promise.resolve()
}
export const validateInnIndividual = (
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
                new Error("ИНН может состоять только из 12 (физ. лицо) цифр")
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

export const validateKpp = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    }
    if (!/^\d+$/.test(value)) {
        return Promise.reject(new Error("КПП может состоять только из цифр"))
    }
    if (value.length <= 9) {
        return Promise.resolve()
    }
    return Promise.reject(new Error("КПП должен состоять из 9 цифр"))
}

export const validateOgrn = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d+$/.test(value)) {
        return Promise.reject(new Error("ОГРН может состоять только из цифр"))
    } else if (!value || value.length === 13 || value.length === 15) {
        return Promise.resolve()
    }
    return Promise.reject(new Error("ОГРН должен состоять из 13 или 15 цифр"))
}

export const validateOkpo = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d+$/.test(value)) {
        return Promise.reject(new Error("ОКПО может состоять только из цифр"))
    } else if (!value || value.length === 8 || value.length === 10) {
        return Promise.resolve()
    }
    return Promise.reject(new Error("ОКПО должен состоять из 8 или 10 цифр"))
}

// расчетный счет
export const validateCurrentAccount = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d+$/.test(value)) {
        return Promise.reject(
            new Error("Расчетный счет может состоять только из цифр")
        )
    } else if (value.length < 20 || value.length > 20) {
        return Promise.reject(
            new Error("Расчетный счет должен состоять из 20 цифр")
        )
    }
    return Promise.resolve()
}

// корреспондентский счет
export const validateCorrespondentAccount = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d+$/.test(value)) {
        return Promise.reject(
            new Error("Корреспондентский счет может состоять только из цифр")
        )
    } else if (value.length < 20 || value.length > 20) {
        return Promise.reject(
            new Error("Корреспондентский счет должен состоять из 20 цифр")
        )
    }
    return Promise.resolve()
}

export const validateBik = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d+$/.test(value)) {
        return Promise.reject(new Error("БИК может состоять только из цифр"))
    } else if (value.length < 9 || value.length > 9) {
        return Promise.reject(new Error("БИК должен состоять из 9 цифр"))
    }
    return Promise.resolve()
}

export const validateDays = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d+$/.test(value)) {
        return Promise.reject(new Error("Можно указывать только цифры"))
    } else if (Number(value) < 1) {
        return Promise.reject(new Error("Необходимо указать больше 0 дней"))
    }
    return Promise.resolve()
}

/**
 * Валидатор серия паспорта РФ
 *
 * Проверяет, что серия паспорта соответствует требованиям:
 * - Должен содержать ровно 4 цифр
 * - Не может состоять из всех нулей ("0000")
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение серия паспорта для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 *   - "Серия должна состоять из 4 цифр" (если формат неверный)
 *   - "Не корректная серия" (если все цифры нули)
 *
 * @example
 * // Использование в Ant Design Form.Item
 * <Form.Item
 *   name="passportSeries"
 *   rules={[{ validator: validateSeriesPassport }]}
 * >
 *   <Input placeholder="Серия паспорта" />
 * </Form.Item>
 *
 */
export const validateSeriesPassport = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d{4}$/.test(value)) {
        return Promise.reject(new Error("Серия может состоять из 4 цифр"))
    } else if (value === "0000") {
        return Promise.reject(new Error("Не корректная серия"))
    }

    return Promise.resolve()
}

/**
 * Валидатор номера паспорта РФ
 *
 * Проверяет, что номер паспорта соответствует требованиям:
 * - Должен содержать ровно 6 цифр
 * - Не может состоять из всех нулей ("000000")
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение номера паспорта для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 *   - "Номер должен состоять из 6 цифр" (если формат неверный)
 *   - "Не корректный номер" (если все цифры нули)
 *
 * @example
 * // Использование в Ant Design Form.Item
 * <Form.Item
 *   name="passportNumber"
 *   rules={[{ validator: validateNumberPassport }]}
 * >
 *   <Input placeholder="Номер паспорта" />
 * </Form.Item>
 *
 */
export const validateNumberPassport = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d{6}$/.test(value)) {
        return Promise.reject(new Error("Номер должен состоять из 6 цифр"))
    } else if (value === "000000") {
        return Promise.reject(new Error("Не корректный номер"))
    }
    return Promise.resolve()
}
