export type ScheduleItem = {
    dayNumber: number;
    start: string;
    end: string;
};

export type SchedulesRow = {
    merchandiser: string; // guid
    merchandiserName: string;
    store: string; // guid
    storeName: string;
    responsible: string;
    schedule: ScheduleItem[];
    totalNumberOfHours: number; // число часов
    productGroups: string; // представление группы товаров
};
