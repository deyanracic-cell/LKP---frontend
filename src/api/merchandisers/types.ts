import { Dayjs } from 'dayjs';

import { DeactivateReasonEnum, MerchandiserStatusEnum } from '../../types/merchandisers';
import { ICommonResponse } from '../types';

export interface IMerchandisersQueryParams {
    start?: number;
    size?: number;
    filter?: string;
    sort?: string;
    supplierId?: string;
}

export interface IMerchandiser {
    guid: string;
    fio: string;
    status: MerchandiserStatusEnum;
    comment: string;
    notAllRequiredFieldsAreFilledIn?: boolean;
    reasonForDeactivation: DeactivateReasonEnum;
    commentForDeactivation: string;
    commentForActivation: string;
}

export interface IMerchandiserDetailApi {
    guid: string;
    fio: string;
    status: MerchandiserStatusEnum;
    reasonForDeactivation: DeactivateReasonEnum;
    commentForDeactivation: string;
    commentForActivation: string;
    passportSeries: string;
    passportNumber: string;
    inn: string;
    dateOfBirth: string;
    medicalBookNumber: string;
    phone: string;
    responsibleName: string;
    responsiblePhone: string;
    responsibleEmail: string;
    photo: string | null;
    photoName: string | null;
    stores: string[];
    deleteMark?: boolean;
}

export interface IMerchandiserDetail {
    guid: string;
    name: string;
    surname: string;
    patronymic: string;
    status: MerchandiserStatusEnum;
    notAllRequiredFieldsAreFilledIn?: boolean;
    reasonForDeactivation: DeactivateReasonEnum;
    commentForDeactivation: string;
    commentForActivation: string;
    passportSeries: string;
    passportNumber: string;
    inn: string;
    dateOfBirth: Dayjs;
    medicalBookNumber: string;
    phone: string;
    responsibleName: string;
    responsiblePhone: string;
    responsibleEmail: string;
    photo: string | null;
    photoName: string | null;
    stores: string[];
    deleteMark?: boolean;
}

export interface IMerchandisersResponse extends ICommonResponse {
    data: IMerchandiser[];
    total: number;
}

export interface IMerchandiserPhotoResponse extends ICommonResponse {
    data: {
        photo: string;
    };
}

export interface IMerchandiserDetailQueryParams {
    guid?: string;
    supplierId?: string;
}
