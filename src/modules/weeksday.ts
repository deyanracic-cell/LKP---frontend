import { IWeekDay } from 'types';

export const getWeekDay = (num: number) => {
    switch (num) {
        case 1:
            return 'Пн';
        case 2:
            return 'Вт';
        case 3:
            return 'Ср';
        case 4:
            return 'Чт';
        case 5:
            return 'Пт';
        case 6:
            return 'Сб';
        case 7:
            return 'Вс';
        default:
            return 'error';
    }
};
export const getWeekNumber = (num: string): number => {
    switch (num) {
        case 'Пн':
            return 1;
        case 'Вт':
            return 2;
        case 'Ср':
            return 3;
        case 'Чт':
            return 4;
        case 'Пт':
            return 5;
        case 'Сб':
            return 6;
        case 'Вс':
            return 7;
        default:
            return -1;
    }
};

export const arrWeeksDay = (): IWeekDay[] => {
    const arr = [];
    arr.push(
        {
            key: 'monday',
            name: 'Пн',
            fullname: 'Понедельник',
            class: '',
            number: 1,
        },
        {
            key: 'tuesday',
            name: 'Вт',
            fullname: 'Вторник',
            class: '',
            number: 2,
        },
        {
            key: 'wednesday',
            name: 'Ср',
            fullname: 'Среда',
            class: '',
            number: 3,
        },
        {
            key: 'thursday',
            name: 'Чт',
            fullname: 'Четверг',
            class: '',
            number: 4,
        },
        {
            key: 'friday',
            name: 'Пт',
            fullname: 'Пятница',
            class: '',
            number: 5,
        },
        {
            key: 'saturday',
            name: 'Сб',
            fullname: 'Суббота',
            class: '',
            number: 6,
        },
        {
            key: 'sunday',
            name: 'Вс',
            fullname: 'Воскресенье',
            class: '',
            number: 7,
        },
    );
    return arr;
};
