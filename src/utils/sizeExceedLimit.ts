/**
 * Проверяет, превышает ли размер файла заданный лимит (в мегабайтах).
 *
 * @param {File} file - Файл, который нужно проверить.
 * @param {number} sizeInMB - Максимально допустимый размер файла в мегабайтах.
 * @returns {boolean} - Возвращает `true`, если размер файла больше или равен лимиту; иначе — `false`.
 */
export const sizeExceedLimit = (file: File, sizeInMB: number): boolean => {
    const MAX_SIZE_BYTES = sizeInMB * 1024 * 1024;
    return file.size >= MAX_SIZE_BYTES;
};
