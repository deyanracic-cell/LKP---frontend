export function generateGuid(): string {
    const hex = (len: number) =>
        Array.from({ length: len }, () => Math.floor(Math.random() * 16).toString(16)).join('');

    const timeLow = hex(8); // 8 символов
    const timeMid = hex(4); // 4 символа
    const timeHiAndVersion = `1${hex(3)}`; // версия = 1 → '1xxx'
    const variantFirst = ['8', '9', 'a', 'b'][Math.floor(Math.random() * 4)];
    const clockSeq = variantFirst + hex(3); // вариант = '8/9/a/bxxx'
    const node = hex(12); // 12 символов

    return `${timeLow}-${timeMid}-${timeHiAndVersion}-${clockSeq}-${node}`;
}
