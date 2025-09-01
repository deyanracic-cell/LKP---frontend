// форматирование значений для оси Y
export const formatYAxisTicks = (value: number): string => {
    if (value >= 1_000_000) {
        const millions = Math.floor(value / 1_000_000);
        const thousands = Math.floor((value % 1_000_000) / 1_000);

        return `${millions} млн. ${thousands > 0 ? `${thousands} тыс.` : ''}`;
    } else if (value >= 1000) {
        return `${value / 1_000} тыс.`;
    }
    return `${value} руб.`;
};

// расчет значений оси Y
export const calculateYAxisTicks = (maxValue: number): number[] => {
    if (maxValue <= 100_000) {
        return [1_000, 50_000, 100_000];
    } else if (maxValue <= 1_000_000) {
        return [100_000, 500_000, 1_000_000];
    } else if (maxValue <= 4_000_000) {
        return [500_000, 2_000_000, 4_000_000];
    } else if (maxValue <= 10_000_000) {
        return [1_000_000, 2_000_000, 10_000_000];
    } else if (maxValue <= 20_000_000) {
        return [5_000_000, 10_000_000, 20_000_000];
    }
    const step1 = Math.ceil(maxValue * 0.2);
    const step2 = Math.ceil(maxValue * 0.5);
    const step3 = maxValue;
    return [step1, step2, step3];
};
