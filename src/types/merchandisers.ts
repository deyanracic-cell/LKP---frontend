export interface IMerchandisersFilter {
    id: 'fio' | 'status' | 'reasonForDeactivation' | 'store' | 'format' | 'city';
    value: string | string[] | boolean;
}

export interface IMerchandisersSort {
    id: 'fio' | 'status' | 'reasonForDeactivation';
    asc: string;
}

/**
 * статусы которые могут меняться помечены ***
 */
// eslint-disable-next-line no-shadow
export enum MerchandiserStatusEnum {
    Creation = 'Создание',
    UploadedToStores = 'ВыгруженНаМагазины', // ***
    ChangesNotUploaded = 'ИзмененияНеВыгружены',
    Deactivated = 'Деактивирован', // ***
    ActivationRequested = 'ЗаявкаНаАктивацию', // ***
}

// eslint-disable-next-line no-shadow
export enum DeactivateReasonEnum {
    Other = 'Другое',
    Voluntary = 'УвольнениеПоСобственному',
    None = '',
}

/**
 * при запросе списка мерчандандайзеров причина деактивации приходит в виде строки,
 * то есть строка отличная от перечислений DeactivateReasonEnum.
 * отдельный enum для каких-либо вычислений
 */
// eslint-disable-next-line no-shadow
export enum BackendDeactivateReasonEnum {
    Other = 'Другое',
    Voluntary = 'Увольнение (по собственному желанию)',
    None = '',
}
