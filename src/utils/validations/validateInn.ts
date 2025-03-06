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
