/* eslint-disable */

import { Dayjs } from 'dayjs';

export enum DateFormat {
    toStringDD = 'DD-MM-YYYY',
    toStringDDDot = 'DD.MM.YYYY',
    toStringYYY = 'YYYY-MM-DD',
    toServerString = 'YYYY-MM-DDTHH:mm:ss',
}

export interface IAvailableStores extends IValue {
    city: IValue;
    format: IValue;
    region: IValue;
}

export interface ICommon {
    stores: IValue[];
    segments: IValue[];
    availableStores: IAvailableStores[];
    availableCities: IValue[];
    availableFormats: IValue[];
    filterStores: IAvailableStores[];
    checkStores: IAvailableStores[];
    availableProducers: IOptions[];
    availableWaresGroups: IOptions[];
    availableTempModes: IOptions[];
    instruction: IInstruction;
    instructionList: IInstructionApi[];
    loadingAvailableStores: boolean;
}

export interface IOptions {
    id: string;
    value: string;
    disabled: boolean;
}

export interface IValue {
    id: string;
    value: string;
}

export type ResponseStoresType = {
    resultCode: number;
    message: string[];
    data: IValue[];
};

export type ResponseSegmentsType = {
    resultCode: number;
    message: string[];
    data: IValue[];
};

export type DateType = {
    dayjs: Dayjs;
    dateString: string;
};

export type PeriodType = {
    startDate: DateType;
    endDate: DateType;
};

export interface IPeriod {
    startDate: DateType;
    endDate: DateType;
}

export interface IPeriodString {
    startDate: string;
    endDate: string;
}

export interface IInstructionApi {
    router: string;
    path: string;
    title?: string;
}

export interface IInstruction {
    undersupply: string | null;
    scheduleDelivery: string | null;
    invoice: string | null;
    penaltyregistry: string | null;
    undersupplyReport: string | null;
    priceChange: string | null;
    outsourcing: string | null;
    priceList: string | null;
    merchandising: string | undefined;
}

export interface IValueLabel {
    value: any;
    label: any;
}

export type UploadCustomRequestType = {
    onProgress: (event: { percent: number }) => void;
    onError: (event: Error, body?: Object) => void;
    onSuccess: (body: Object) => void;
    data: object;
    filename: string;
    file: any;
    withCredentials: boolean;
    action: string;
    headers: object;
};

export type DatePickerType = object | null;
export type DatePickerOnChangeHandlerType = (date: DatePickerType, dateString: string[]) => void;
