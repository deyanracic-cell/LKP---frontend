/**
 * Сортирует массив объектов по алфавиту по указанному полю.
 *
 * Исходный массив не мутируется — возвращается новая копия.
 * Поддерживает `undefined` / `null` значения.
 * Использует locale-aware сортировку (корректно работает с кириллицей).
 *
 * @template T Тип элементов массива
 * @template K Ключ объекта `T`, по которому выполняется сортировка
 *
 * @param list Массив объектов для сортировки
 * @param key Ключ объекта, значение которого используется для сортировки
 *
 * @returns Новый массив, отсортированный по алфавиту
 *
 * @example
 * sortByAlphabet(users, 'name');
 * sortByAlphabet(instructions, 'title');
 * sortByAlphabet(routes, 'path');
 */
export const sortByAlphabet = <T, K extends keyof T>(list: T[], key: K): T[] =>
    [...list].sort((a, b) =>
        String(a[key] ?? '').localeCompare(String(b[key] ?? ''), 'ru', { sensitivity: 'base' }),
    );
