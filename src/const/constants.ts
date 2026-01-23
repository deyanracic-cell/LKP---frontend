/* eslint-disable */

import ExcelJS from 'exceljs';

export const COLOR_ACTIVE_ITEMS = 'var(--COLOR-ACTIVE_ITEMS)';
export const LAYOUT_COLOR = '#f6f7f8';
export const SERVICE_HEADER_COLOR = '#f6f7f8';
export const HEADER_LAYOUT_COLOR = '#FFFFFF';
export const MENU_LAYOUT_COLOR = '#1a2c3f';
export const FOOTER_LAYOUT_COLOR = '#61913d';
export const LAYOUT_HEIGHT = 'calc(100vh - var(--HEAD_HEIGHT) - var(--FOOTER_HEIGHT))';
export const HEAD_HEIGHT = '80px';
export const LEFT_MENU_HEGHT = 'calc(100vh - var(--HEAD_HEIGHT))';
export const FOOTER_HEIGHT = '70px';
export const TEXT_HIGHLIGHT_COLOR: string = '#007112';
export const BASE_FONT: string = 'Roboto';
export const BORDER_SHADOW = '2px 2px 2px rgba(0, 0, 0, 0.25)';
export const BORDER_SHADOW_MENU = '7px 0px 7px -7px rgba(221, 221, 221, 1)';
export const MARGIN_MAIN = '0 0 0 5px ';
export const PADDING_TOP = '16px';
export const PADDING_RIGHT = '24px';
export const PADDING_BOTTOM = '16px';
export const PADDING_LEFT = '35px';
export const PADDING_MAIN =
    'var(--PADDING_TOP) var(--PADDING_RIGHT) var(--PADDING_BOTTOM) var(--PADDING_LEFT)';
export const BACKGROUND_SECOND_COLOR = 'rgb(10, 10, 10)';
export const COLOR_GREEN_BUTTON = '#61913d';
export const COLOR_PRIMARY_BUTTON = '#25A4FF';
export const COLOR_RED_BUTTON = '#DC4B3E';
export const COLOR_SELECTED_ITEMS = '#FF8E3D';
export const PAGE_HEAD_HEIGHT = '57px';
export const COLLAPSE_HEAD_HEIGHT = '56px';
export const ANT_TABS_HEIGHT = '46px';
export const CONTENT_WITHOUT_HEAD_HEIGHT =
    'calc(100vh - var(--HEAD_HEIGHT) - var(--FOOTER_HEIGHT) - var(--PAGE_HEAD_HEIGHT) - var(--PADDING_TOP) - var(--PADDING_BOTTOM))';
export const CONTENT_WITHOUT_HEAD_AND_TABS_HEIGHT =
    'calc(100vh - var(--HEAD_HEIGHT) - var(--FOOTER_HEIGHT) - var(--PAGE_HEAD_HEIGHT) - var(--PADDING_TOP) - var(--PADDING_BOTTOM) - var(--ANT_TABS_HEIGHT))';
export const TABLE_HEADER_COLOR = '#e6e7e9';
export const TABLE_ROW1_COLOR = '#f8f8f8';
export const TABLE_ROW2_COLOR = '#f0efef';
export const TABLE_ROW_HOWER_COLOR = '#e6e7e9';
export const BORDER_RADIUS = '5px';
export const EMPLOYEE_DELETION_ID = '00000000-0000-0000-0000-000000000000';
export const LIST_MANAGER_SOLUTIONS_STATUS = [
    {
        key: 'penaltyExposed',
        value: 'Выставлен штраф',
    },
    {
        key: 'underConsideration',
        value: 'На рассмотрении',
    },
    {
        key: 'penaltyNotAppointed',
        value: 'Штраф не назначен',
    },
];
export const LIST_PROMO = [
    {
        key: true,
        value: 'да',
    },
    { key: false, value: 'нет' },
];
export const MONTH = [
    'январь',
    'февраль',
    'март',
    'апрель',
    'май',
    'июнь',
    'июль',
    'август',
    'сентябрь',
    'октябрь',
    'ноябрь',
    'декабрь',
];

export const RU_SHORT_MONTHS = [
    'янв.',
    'февр.',
    'март',
    'апр.',
    'май',
    'июн.',
    'июл.',
    'авг.',
    'сент.',
    'окт.',
    'нояб.',
    'дек.',
];

export const CONTRACT_VALUES = [
    {
        value: 0,
        label: 'Заключен договор с Самбери/Раз-Два/Близкий',
    },
    {
        value: 1,
        label: 'Не заключен договор с Самбери/Раз-Два/Близкий',
    },
];

export const YES_NO_VALUES = [
    {
        value: 1,
        label: 'Да',
    },
    {
        value: 0,
        label: 'Нет',
    },
];
export const REQUIRED_FIELDS_USER = true;

export const TAB_KEYS = {
    SCHEDULE: 'schedule',
    CONDITIONS: 'conditions',
    APPLICATIONS: 'applications',
};
export const TAB_KEYS_OUTSORSING = {
    APPLICATIONS: 'applications',
    EMPLOYEES: 'employees',
    PRETENSIONS: 'pretensions',
};

export const YesNoValuesTypical = (typicalConditionYes: boolean) => [
    {
        value: true,
        label: 'Да',
        typicalCondition: typicalConditionYes,
    },
    {
        value: false,
        label: 'Нет',
        typicalCondition: !typicalConditionYes,
    },
];

export const NO_NUMBER = 'Б/Н';

export const EXCELJS_BORDER: Partial<ExcelJS.Borders> = {
    top: { style: 'thin' },
    bottom: { style: 'thin' },
    left: { style: 'thin' },
    right: { style: 'thin' },
};

export const REQUIRED_POINTS_OF_LEGITIMACY = [1, 2, 4, 5, 6, 7, 11];

export const REQUIRED_FIELD_MESSAGE = 'Поле обязательно для заполнения';

export const DOCUMENT_TYPE_LIST = ['Паспорт гражданина РФ', 'Иностранный паспорт'];

export const LINK_TO_1C_PROD = 'https://lkp.samberi.com/lkp/ru_RU/';
export const LINK_TO_1C_DEV = 'https://or-server.samberi.com/test_LKP_zavarin/ru_RU/';

export const MANUAL_LOGOUT_STORAGE_KEY = 'rk_manual_logout_flag';

export const INSTRUCTION_TITLES: Record<string, string> = {
    undersupply: 'Недопоставки',
    penaltyregistry: 'Реестр штрафов',
    undersupplyReport: 'Уровень сервиса',
    scheduleDelivery: 'График поставки',
    invoice: 'Диспетчер документов',
    priceChange: 'Переоценка',
    outsourcing: 'Аутсорс',
    priceList: 'Прайс-лист',
    merchandising: 'Мерчандайзинг',
};
