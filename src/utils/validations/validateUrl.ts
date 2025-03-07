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
