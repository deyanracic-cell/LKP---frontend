export const normalizePhoneForMask = (value?: string | null) => {
    if (!value) return undefined;

    // Оставляем только цифры
    let digits = value.replace(/\D/g, '');

    // Если начинается с 8 — заменяем на 7
    if (digits.startsWith('8')) {
        digits = `7${digits.slice(1)}`;
    }

    // Если начинается не с 7 — добавляем 7 в начало
    if (!digits.startsWith('7')) {
        digits = `7${digits}`;
    }

    // Берём только нужные 11 цифр
    digits = digits.slice(0, 11);

    // Форматируем под маску +7 000 000 00 00
    const parts = [
        digits.slice(1, 4), // xxx
        digits.slice(4, 7), // xxx
        digits.slice(7, 9), // xx
        digits.slice(9, 11), // xx
    ];

    return `+7 ${parts[0]} ${parts[1]} ${parts[2]} ${parts[3]}`.trim();
};
