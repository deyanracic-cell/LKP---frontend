import dayjs from 'dayjs';

export const isWeekend = (day: number | undefined) => {
    if (typeof day !== 'number') return false;
    return day === 0 || day === 6;
};

export const isWeekendCustom = (day: number | undefined) => {
    if (typeof day !== 'number') return false;
    return day === 5 || day === 6;
};

export const fmtHM = (isoLike: string) =>
    dayjs(isoLike).isValid() ? dayjs(isoLike).format('HH:mm') : '';
