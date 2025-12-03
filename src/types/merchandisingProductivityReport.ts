export type LeafRow = {
    key: string;
    isGroup?: false;

    /** агрегированная строка мерча (день+операция) */
    isAgg?: boolean;

    /** строка-деталь (конкретная запись) */
    isDetail?: boolean;

    /** поддерживаем вложенность у агрегированных строк */
    children?: LeafRow[];

    date?: string; // ISO
    typeOfOperation?: string;
    unit?: string;
    merchandiserName?: string;

    quantity?: number;
    skuPerHour?: number;
    secondsPlan?: number;
    secondsFact?: number;
    secondsDivergence?: number;
};

export type GroupRow = {
    key: string;
    isGroup: true;
    storeName: string;
    children: LeafRow[];

    /** итоги по магазину (выводятся в строке магазина) */
    quantity?: number;
    skuPerHour?: number;
    secondsPlan?: number;
    secondsFact?: number;
    secondsDivergence?: number;
};

export type Row = GroupRow | LeafRow;
