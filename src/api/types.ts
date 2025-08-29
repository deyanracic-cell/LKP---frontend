/* eslint-disable */

import { IValue, IValueLabel } from 'types';

export interface ICommonResponse {
    resultCode: number;
    messages: string[];
}
export interface IValueResponse extends ICommonResponse {
    data: IValue[];
}

export interface IExcelResponse extends ICommonResponse {
    data: string;
}

export interface IIdResponse extends ICommonResponse {
    data: { id: string };
}
export interface IAttachmentsData {
    id: string;
    name: string;
    date: string;
    author: string;
}

export interface IAttachmentsResponse extends ICommonResponse {
    data: IAttachmentsData[];
}
export interface IRegisterPartnerResponse extends ICommonResponse {
    data: {
        error: boolean;
        questionnaire: boolean;
        messages: string[];
    };
    tokens: {
        accessToken: string;
        refreshToken: string;
        expiresIn: number;
    };
}

export interface ICheckEmailResponse extends ICommonResponse {
    data: {
        status: boolean;
    };
}
export interface ICheckPhoneResponse extends ICommonResponse {
    data: {
        status: boolean;
    };
}

export interface ICheckPhoneRequest {
    params: {
        phone: string;
        inn: string;
    };
}
