import { RuleObject } from "antd/es/form"
import { REQUIRED_FIELD_MESSAGE, REQUIRED_FIELDS_USER } from "const/constants"
import { ProFormInstance } from "@ant-design/pro-components"
import { CustomValidateErrorEntity } from "api/formSupplier/types"
import { openNotification } from "modules/common"

export const validationRules = {
    required: {
        required: REQUIRED_FIELDS_USER,
        message: REQUIRED_FIELD_MESSAGE,
    },
    employeeCard: {
        required: REQUIRED_FIELDS_USER,
        message: REQUIRED_FIELD_MESSAGE,
    },
}

/**
 * Валидатор адреса
 *
 * Проверяет, что строка содержит только допустимые символы для адреса:
 * - Русские буквы (включая ёЁ)
 * - Цифры
 * - Римские цифры (IVXLCDM в любом регистре)
 * - Разрешенные специальные символы: пробел, дефис, скобки, !?,./
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если значение пустое или соответствует шаблону
 * - Reject с Error: "Поле может содержать только русские буквы, цифры, римские цифры и знаки"
 *
 * @example
 * // Использование в Ant Design Form
 * <Form.Item
 *   name="address"
 *   rules={[{ validator: validateAddress }]}
 * >
 *   <Input placeholder="Введите адрес" />
 * </Form.Item>
 */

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
/**
 * Валидатор русских букв
 *
 * Проверяет, что строка содержит только:
 * - Русские буквы (включая ёЁ)
 * - Дефисы
 * - Пробелы
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если значение пустое или содержит только русские буквы
 * - Reject с Error: "Поле может содержать только русские буквы"
 *
 * @example
 * // Использование для ФИО
 * <Form.Item
 *   name="lastName"
 *   rules={[{ validator: validateOnlyRussianLetter }]}
 * >
 *   <Input placeholder="Фамилия" />
 * </Form.Item>
 */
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

/**
 * Валидатор номера телефона (10 цифр без кода страны)
 *
 * Проверяет, что строка содержит ровно 10 цифр без других символов
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если значение пустое или содержит 10 цифр
 * - Reject с Error: "Номер телефона должен состоять из 10 цифр (без +7)"
 *
 * @example
 * // Использование для простого ввода телефона
 * <Form.Item
 *   name="phone"
 *   rules={[{ validator: validatePhoneNumber }]}
 * >
 *   <Input placeholder="Телефон (10 цифр)" />
 * </Form.Item>
 */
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
/**
 * Валидатор номера телефона в формате с маской "+7 XXX XXX XX XX"
 *
 * Проверяет строгое соответствие российского номера телефона стандартному формату:
 * - Обязательное наличие "+7 " в начале
 * - 3 цифры кода оператора
 * - 3 цифры первой части номера
 * - 2 цифры второй части номера
 * - 2 цифры третьей части номера
 * - Все группы разделены пробелами
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется, сохраняется для совместимости)
 * @param {string} value - Номер телефона для проверки
 *
 * @returns {Promise<void>} Promise, который:
 * - Переходит в resolve, если:
 *   - Значение пустое (пропускает пустые значения)
 *   - Номер соответствует формату "+7 XXX XXX XX XX"
 * - Переходит в reject с ошибкой, если:
 *   - Номер не соответствует требуемому формату
 *
 * @throws {Error} С сообщением "Введите номер в формате +7 XXX XXX XX XX"
 *
 * @example
 * // Пример использования с Ant Design Form.Item
 * <Form.Item
 *     name="phone"
 *     label="Номер телефона"
 *     rules={[
 *         {
 *             validator: validateMaskPhoneNumber
 *         }
 *     ]}
 * >
 *     <MaskedInput
 *         mask="+7 000 000 00 00"
 *         addonBefore={<PhoneOutlined rev={undefined} />}
 *     />
 * </Form.Item>
 *
 * @example
 * // Пример ручного вызова
 * validateMaskPhoneNumber({}, '+7 912 345 67 89')
 *   .then(() => console.log('Номер валиден'))
 *   .catch(err => console.error(err.message));
 *
 * @note Особенности реализации:
 * - Специально разработана для работы с маской ввода телефона
 * - Проверяет только формат, не проверяет действительность номера
 * - Требует строгого соответствия маске с пробелами
 */
export const validateMaskPhoneNumber = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (/^\+7 \d{3} \d{3} \d{2} \d{2}$/.test(value)) {
        return Promise.resolve()
    }
    return Promise.reject(new Error("Введите номер в формате +7 XXX XXX XX XX"))
}

/**
 * Валидатор ИНН (Идентификационный Номер Налогоплательщика)
 *
 * Проверяет корректность ИНН для юридических (10 цифр) и физических лиц (12 цифр):
 * 1. Проверяет, что строка состоит только из цифр
 * 2. Проверяет длину (10 или 12 символов)
 * 3. Проверяет контрольные цифры по алгоритму ФНС
 *
 * @param {string} value - Строка с ИНН для проверки
 * @param {(inn: string) => void} [finishFunc] - Опциональный callback, вызываемый при успешной проверке
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если ИНН валиден
 * - Reject с Error в случаях:
 *   - "ИНН может состоять только из цифр" (если есть нецифровые символы)
 *   - "ИНН может состоять только из 10 (юр. лицо) или 12 (физ. лицо) цифр" (неправильная длина)
 *   - "Неправильное контрольное число" (не прошел проверку контрольных цифр)
 *
 * @example
 * // Пример использования с Ant Design Form
 * <Form.Item
 *   name="inn"
 *   rules={[{
 *     validator: (_, value) => validateInn(value),
 *     message: 'Некорректный ИНН'
 *   }]}
 * >
 *   <Input placeholder="Введите ИНН" />
 * </Form.Item>
 *
 */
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

/**
 * Валидатор ИНН физического лица (индивидуального предпринимателя)
 *
 * Проверяет корректность ИНН только для физических лиц (12 цифр):
 * 1. Проверяет, что строка состоит только из цифр
 * 2. Проверяет длину (строго 12 символов)
 * 3. Проверяет контрольные цифры по алгоритму ФНС
 *
 * @param {string} value - Строка с ИНН для проверки
 * @param {(inn: string) => void} [finishFunc] - Опциональный callback, вызываемый при успешной проверке
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если ИНН валиден
 * - Reject с Error в случаях:
 *   - "ИНН может состоять только из цифр" (если есть нецифровые символы)
 *   - "ИНН может состоять только из 12 (физ. лицо) цифр" (неправильная длина)
 *   - "Неправильное контрольное число" (не прошел проверку контрольных цифр)
 *
 * @example
 * // Пример использования с Ant Design Form
 * <Form.Item
 *   name="inn"
 *   rules={[{
 *     validator: (_, value) => validateInnIndividual(value),
 *     message: 'Некорректный ИНН физ. лица'
 *   }]}
 * >
 *   <Input placeholder="Введите ИНН физического лица" />
 * </Form.Item>
 *
 * @note
 * Отличается от validateInn тем, что принимает только 12-значные ИНН (для физ. лиц)
 */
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

/**
 * Валидатор URL-адреса
 *
 * Проверяет, что переданная строка является корректным URL-адресом.
 * Поддерживает следующие форматы:
 * - С протоколом (http/https) или без
 * - Домены любого уровня
 * - Опциональный порт
 * - Опциональный путь
 *
 * @param {string} url - Строка для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если URL валиден
 * - Reject с Error, если URL не соответствует формату:
 *   - "Введите корректный адрес сайта. Пример: https://example.com"
 *
 * @example
 * // Пример использования с Ant Design Form
 * <Form.Item
 *   name="website"
 *   rules={[{
 *     validator: (_, value) => validateUrl(value),
 *     message: 'Некорректный URL'
 *   }]}
 * >
 *   <Input placeholder="Введите URL сайта" />
 * </Form.Item>
 *
 * @example
 * // Прямой вызов
 * validateUrl('https://example.com')
 *   .then(() => console.log('URL валиден'))
 *   .catch(err => console.error(err.message));
 *
 * @pattern
 * Регулярное выражение для проверки:
 * ^(https?:\/\/)?([a-z0-9.-]+)\.([a-z]{2,})(:[0-9]{2,5})?(\/.*)?$
 */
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

/**
 * Обработчик ошибок валидации для многошаговой формы
 *
 * Функция выполняет следующие действия при ошибке валидации:
 * 1. Прокручивает форму к первому полю с ошибкой
 * 2. Отображает уведомление об ошибке в зависимости от типа действия
 *
 * @param {number} step - Текущий шаг формы (индекс)
 * @param {CustomValidateErrorEntity} errorInfo - Объект с информацией об ошибках валидации
 * @param {"save" | "next" | "submit"} actionType - Тип действия, вызвавшего валидацию:
 *   - "save" - сохранение формы
 *   - "next" - переход к следующему шагу
 *   - "submit" - отправка формы
 * @param {React.MutableRefObject<React.MutableRefObject<ProFormInstance<any> | undefined>[]>} formMapRef -
 *   Ref-объект, содержащий ссылки на экземпляры ProForm для каждого шага
 *
 * @example
 * // Использование
 * onClick: async () => {
 *     try {
 *         await props.formMapRef.current[
 *             _.step
 *         ].current?.validateFields()
 *         child.props.onClick?.()
 *     } catch (errorInfo) {
 *         validationStepMessage(
 *             _.step,
 *             errorInfo as CustomValidateErrorEntity,
 *             "next",
 *             props.formMapRef
 *         )
 * }
},
 * />
 *
 * @sideeffects
 * - Вызывает scrollToField для прокрутки к полю с ошибкой
 * - Отображает уведомление через openNotification
 */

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

/**
 * Валидатор пароля
 *
 * Проверяет, что пароль соответствует требованиям безопасности:
 * - Содержит хотя бы одну заглавную букву (A-Z)
 * - Содержит хотя бы одну строчную букву (a-z)
 * - Содержит хотя бы одну цифру (0-9)
 * - Содержит хотя бы один специальный символ (!@#$%^&*)
 * - Не содержит пробелов
 * - Длина не менее 8 символов
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение пароля для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 *   - "Пароль должен содержать хотя бы одну заглавную букву"
 *   - "Пароль должен содержать хотя бы одну строчную букву"
 *   - "Пароль должен содержать хотя бы одну цифру"
 *   - "Пароль должен содержать хотя бы один специальный символ"
 *   - "Пароль не должен содержать пробелы"
 *   - "Пароль должен быть не менее 8 символов"
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText.Password
 *    label="Пароль"
 *    name="password"
 *    rules={[{ validator: validatePassword }]}
 * />
 */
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

/**
 * Валидатор подтверждения пароля
 *
 * Проверяет, что подтверждение пароля совпадает с оригинальным паролем
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение подтверждения пароля ("Оригинальный пароль для сравнения")
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если значения совпадают или поле пустое
 * - Reject с Error "Пароли не совпадают", если значения разные
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText.Password
 *    label="Подтвердите пароль"
 *    name="confirmPassword"
 *    rules={[{ validator: validateConfirmPassword(password) }]}
 * />
 */
export const validateConfirmPassword = (password: string) => {
    return (_: RuleObject, value: string) => {
        if (!value || password === value) {
            return Promise.resolve()
        }
        return Promise.reject(new Error("Пароли не совпадают"))
    }
}

/**
 * Валидатор КПП
 *
 * Проверяет, что КПП соответствует требованиям:
 * - КПП может состоять только из 9 цифр
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение КПП для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 * - "КПП может состоять только из 9 цифр" (если формат неверный)
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText
 *    label="КПП"
 *    name="kpp"
 *    rules={[{ validator: validateKpp }]}
 * />
 *
 */
export const validateKpp = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d{9}$/.test(value)) {
        return Promise.reject(new Error("КПП может состоять только из 9 цифр"))
    }
    return Promise.resolve()
}

/**
 * Валидатор ОГРН
 *
 * Проверяет, что ОГРН соответствует требованиям:
 * - ОГРН может состоять только из цифр
 * - ОГРН должен состоять из 13 или 15 цифр"
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение ОГРН для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 * - "ОГРН может состоять только из цифр" (если формат неверный)
 * - "ОГРН должен состоять из 13 или 15 цифр" (если не соотвествуют количество цифр)
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText
 *    label="ОГРН"
 *    name="ogrn"
 *    rules={[{ validator: validateOgrn }]}
 * />
 *
 */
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

/**
 * Валидатор ОКПО
 *
 * Проверяет, что ОКПО соответствует требованиям:
 * - ОКПО может состоять только из цифр
 * - ОКПО должен состоять из 8 или 10 цифр
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение ОКПО для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 * - "ОКПО может состоять только из цифр" (если формат неверный)
 * - "ОКПО должен состоять из 8 или 10 цифр" (если не соотвествуют количество цифр)
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText
 *    label="ОКПО"
 *    name="okpo"
 *    rules={[{ validator: validateOkpo }]}
 * />
 *
 */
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

/**
 * Валидатор Расчетного счета
 *
 * Проверяет, что Расчетный счет соответствует требованиям:
 * - Расчетный счет может состоять из 20 цифр
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение Расчетного счета для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 * - "Расчетный счет может состоять из 20 цифр" (если формат неверный)
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText
 *    label="Расчетный счет"
 *    name="mainCurrentAccount"
 *    rules={[{ validator: validateCurrentAccount }]}
 * />
 *
 */
export const validateCurrentAccount = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d{20}$/.test(value)) {
        return Promise.reject(
            new Error("Расчетный счет может состоять из 20 цифр")
        )
    }
    return Promise.resolve()
}

/**
 * Валидатор Корреспондентского счета
 *
 * Проверяет, что Корреспондентский счет соответствует требованиям:
 * - Корреспондентский счет может состоять из 20 цифр
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение Корреспондентского счета для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 * - "Корреспондентский счет может состоять из 20 цифр" (если формат неверный)
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText
 *    label="Корреспондентский счет"
 *    name="correspondentAccount"
 *    rules={[{ validator: validateCorrespondentAccount }]}
 * />
 *
 */
export const validateCorrespondentAccount = (_: RuleObject, value: string) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d{20}$/.test(value)) {
        return Promise.reject(
            new Error("Корреспондентский счет может состоять из 20 цифр")
        )
    }
    return Promise.resolve()
}

/**
 * Валидатор БИК
 *
 * Проверяет, что БИК соответствует требованиям:
 * - БИК может состоять только из 9 цифр
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение БИК для валидации
 * @param {(bik: string) => void} [finishFunc] - Опциональный callback, вызываемый при успешной проверке
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 * - "БИК может состоять только из 9 цифр" (если формат неверный)
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText
 *    label="БИК"
 *    name="bik"
 *    rules={[
 *      {
 *        validator: (_: RuleObject, value: string) => {
 *          return validateBik(_, value, props.debouncedBikDataFetch)
 *        },
 *      },
 *     ]}
 * />
 *
 */
export const validateBik = (
    _: RuleObject,
    value: string,
    finishFunc?: (bik: string) => void
) => {
    if (!value) {
        return Promise.resolve()
    } else if (!/^\d{9}$/.test(value)) {
        return Promise.reject(new Error("БИК может состоять только из 9 цифр"))
    }
    if (finishFunc) finishFunc(value)
    return Promise.resolve()
}

export const validateBikOnChange = (value: string) => {
    return /^\d{9}$/.test(value)
}

/**
 * Валидатор дней схемы поставки
 *
 * Проверяет, что дни паспорта соответствует требованиям:
 * - Должен содержать цифры
 * - Должно быть больше 0
 * - Должен быть строкой (автоматически проверяется TypeScript)
 *
 * @param {RuleObject} _ - Объект правила Ant Design (не используется)
 * @param {string} value - Значение дней для валидации
 *
 * @returns {Promise<void>} Promise, который:
 * - Resolve, если валидация успешна
 * - Reject с Error, если валидация не пройдена:
 *   - "Можно указывать только цифры" (если формат неверный)
 *   - "Необходимо указать больше 0 дней" (если указано 0 или меньше 0 дней)
 *
 * @example
 * // Использование в Ant Design ProFormText
 * <ProFormText
 *    label="Срок транспортировки груза, дней"
 *    name="days"
 *    rules={[{ validator: validateDays }]}
 * />
 *
 */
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

export const createDependentFieldsValidator = (
    _: RuleObject,
    value: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getFieldValue: (name: string) => any,
    dependentFieldNames: string[],
    // eslint-disable-next-line no-shadow
    customValidate?: (_: RuleObject, value: string) => Promise<void>
) => {
    const dependentValues = dependentFieldNames.map(getFieldValue)

    if (
        !value &&
        dependentValues.every((val) => {
            return !val
        })
    ) {
        return Promise.resolve()
    } else if (
        !value &&
        dependentValues.some((val) => {
            return val
        })
    ) {
        return Promise.reject(
            new Error("Обязателен при заполнении других полей")
        )
    }
    if (customValidate) return customValidate(_, value)
    return Promise.resolve()
}

// проверка валидности email
export const isValidEmail = (email: string): boolean => {
    const emailRegex =
        /^(([^<>()[\].,;:\s@"]+(\.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/iu

    return emailRegex.test(email)
}
