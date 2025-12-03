// eslint-disable-next-line no-shadow
export enum IScheduleStatusEnum {
    Preview = 'Ознакомление',
    InProgress = 'ВРаботе',
    ReworkRequired = 'ТребуетсяДоработка',
    Creation = 'Создание',
    Revised = 'Доработан',
    NotExported = 'НеВыгружен',
}

export type IScheduleItem = {
    comment: string;
    guid: string;
    period: string;
    status: IScheduleStatusEnum;
    performance: string;
    number: string;
    responsible: string;
    date: string;
};

export type OneOrMany<T> = T | T[];

export interface PeriodFilter {
    id: 'period';
    value: OneOrMany<string>;
}

export interface StatusFilter {
    id: 'status';
    value: OneOrMany<IScheduleStatusEnum>;
}

export interface NumberFilter {
    id: 'number';
    value: OneOrMany<string | number>;
}

export interface DateFilter {
    id: 'date';
    value: OneOrMany<string>;
}

export interface ResponsibleFilter {
    id: 'responsible';
    value: OneOrMany<string>;
}

export type ScheduleFilterItem =
    | PeriodFilter
    | StatusFilter
    | NumberFilter
    | DateFilter
    | ResponsibleFilter;

type PeriodSort = {
    id: 'period';
    asc: string;
};

type ScheduleSortItem = PeriodSort;

export type ScheduleFilter = ScheduleFilterItem[];
export type ScheduleSort = ScheduleSortItem[];
