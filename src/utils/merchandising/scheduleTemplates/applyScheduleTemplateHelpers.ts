import { nullDate1c } from 'const/merchandising/scheduleTemplatesConst';
import { Dayjs } from 'dayjs';

/**
 * Проверка "выходного": если и start, и end равны "нулевой" дате из 1С ("0001-01-01T00:00:00"),
 * то этот день считается пустым (нерабочим) и в расписание не попадает.
 */
export const isDayOff = (start?: string, end?: string) =>
    start === nullDate1c && end === nullDate1c;

/**
 *  Функция переводит "день недели" из формата dayjs (где воскресенье = 0, понедельник = 1, ..., суббота = 6)
 *  в наш внутренний формат шаблона (где понедельник = 0, ..., воскресенье = 6).
 *  Как это работает:
 *  - dayjs().day() возвращает числа 0–6, где 0 = воскресенье
 *  - сдвигаем их на +6, чтобы воскресенье (0) стало 6, а понедельник (1) → 7
 *  - затем берём остаток от деления на 7 → понедельник становится 0, вторник 1, ..., воскресенье 6.
 *  Таким образом, формула (d.day() + 6) % 7 даёт индекс дня недели в формате шаблона если способ заполнения FillingMethodEnum.BY_WEEKS.
 */
export const mondayBasedIndex = (d: Dayjs) => (d.day() + 6) % 7;

export interface IScheduleSlot {
    dayNumber: number;
    start: string;
    end: string;
}
