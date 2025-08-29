/* eslint-disable */

import { ICommonResponse } from 'api/types';
import { DateFormat, ISupplierDataByName, IValue, IValueLabel } from 'types';

type FormErrorField = {
    name: (string | number)[];
    error: string[];
    warnings?: string[];
};

export type CustomValidateErrorEntity = {
    values: Record<string, any>;
    errorFields: FormErrorField[];
    outOfData: boolean;
};
export interface ICorportalFormStatusData {
    statusCode: string;
    status: string;
    errorDetails: {};
    editable: boolean;
}

export interface IFormSupplierActiveRequest {
    userLogin: string | null;
}

export interface IEmployee {
    id: string | null;
    code: string;
    post: string;
    job: string;
    fio: string;
    phone: string;
    email: string;
}

interface IAlcoTable {
    id: string | null;
    adr: string;
    kpp: string;
    square: string;
}

export interface IWaresGroupForm {
    id: string | null;
    waresFood: string;
    groupType: number;
    segmentType: string;
    brands: string;
    status: string;
    priority: boolean;
    segments: string[];
}

export interface IDiadocCounteragents {
    boxId: string;
    title: string;
    fnsParticipantId: string;
    status: string;
    error: boolean;
    message: string | null;
}

export interface IFirstStepFormData {
    ogrn: string;
    kpp: string;
    inn: string;
    fullName: string;
    shortName: string;
    type: string;
    holdingName: string;
    previousName: string;
    okpo: string;
    nds: boolean;
    taxWay: string;
    companyCreatedDate: string;
    jurAddr: string;
    officeAddr: string;
    postAddr: string;
    site: string;
    mainCurrentAccount: string;
    correspondentAccount: string;
    bank: string;
    bik: string;
    additionalCurrentAccount: string;
    additionalBank: string;
    additionalBik: string;
    positionManager: string;
    fioManager: string;
    documentManager: string;
    fioChiefAccountant: string;
    positionViceManager: string;
    fioViceManager: string;
    documentViceManager: string;
    dateBeginDover: string;
    employees: IEmployee[];
    alcoIs: boolean;
    alcoLicensingSeries: string;
    alcoLicensingNumber: string;
    alcoLicensingAuth: string;
    alcoDateRange: DateFormat.toStringDDDot[];
    alcoTable: IAlcoTable[];
    waresGroups: IWaresGroupForm[];
    commercialOffer: string;
    barcodePossibility: boolean;
    mercuryGuid: string;
    stm: boolean;
    edi: boolean;
    personalAgree: boolean;
    format: string[];
    edo: boolean;
    diadocCounteragents: IDiadocCounteragents;
    documentManagerNumber: string;
    dateBegin: string;
    documentViceManagerNumber: string;
    documentManagerNoNumber: boolean;
    documentViceManagerNoNumber: boolean;
}

interface ISchemeTable {
    where: string;
    way: string;
    cond: string;
    min: string;
    percent: string;
    days: string;
}

export interface IContactOfProviderTable {
    id: string | null;
    producer: string;
    segment: string;
    city: string;
    fio: string;
    email: string;
    phone: string;
    timeRange: string[];
}

export interface ISecondStepFormData {
    schemeTable: ISchemeTable[];
    contactOfProviderTable: IContactOfProviderTable[];
    freeDelivery: number;
    deliveryCity: string;
    palletsReturn: boolean;
    pallet: boolean;
    temperature: number;
    temperatureDetail: string;
    signingStandardForm: boolean;
}

export interface IThirdStepFormData {
    deferment_of_payment: number;
    transfer_of_ownership: string;
    goods: number;
    promo: number;
    service_for_orders: number;
    payment_premiums: number;
    payment_goods: number;
    shipment_alco: number;
    alco_warehouse: number;
    loaded_pallet: number;
    wrong_data_supplier: number;
    wrong_data_goods: number;
    forgery_goods: number;
    price_fixing_period: number;
    period_changes_goods: number;
    period_termination_contract: number;
}

export interface IFileList {
    id: string;
    pathAbs: string;
    pathReal: string;
    pathUser: string;
    codeFile: string;
    fileUserName: string;
    hash: string;
}

export interface IFourthStepFormData {
    fileList: IFileList[];
}

export interface IFormDataSupplier {
    formId: string;
    userLogin: string;
    currentSupplier: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    sentAt: string | null;
    firstStep?: IFirstStepFormData;
    secondStep?: ISecondStepFormData;
    thirdStep?: IThirdStepFormData;
    fourthStep?: IFourthStepFormData;
}

export interface IFormSupplierActiveData {
    corportalData: ICorportalFormStatusData;
    formData: IFormDataSupplier;
    statusName: string;
}

export interface IFormSupplierActiveResponse extends ICommonResponse {
    data: IFormSupplierActiveData;
}

export class FormDataSupplier
    implements Omit<IFormDataSupplier, 'createdAt' | 'updatedAt' | 'sentAt'>
{
    formId = '';
    userLogin = '';
    currentSupplier = '';
    status = '';
    firstStep = {
        ogrn: '',
        kpp: '',
        inn: '',
        fullName: '',
        shortName: '',
        type: '',
        holdingName: '',
        previousName: '',
        okpo: '',
        nds: false,
        taxWay: '',
        companyCreatedDate: '',
        jurAddr: '',
        officeAddr: '',
        postAddr: '',
        site: '',
        mainCurrentAccount: '',
        correspondentAccount: '',
        bank: '',
        bik: '',
        additionalCurrentAccount: '',
        additionalBank: '',
        additionalBik: '',
        positionManager: '',
        fioManager: '',
        documentManager: '',
        fioChiefAccountant: '',
        positionViceManager: '',
        fioViceManager: '',
        documentViceManager: '',
        dateBeginDover: '',
        employees: [],
        alcoIs: false,
        alcoLicensingSeries: '',
        alcoLicensingNumber: '',
        alcoLicensingAuth: '',
        alcoDateRange: [],
        alcoTable: [],
        waresGroups: [],
        commercialOffer: '',
        barcodePossibility: false,
        mercuryGuid: '',
        stm: false,
        edi: false,
        personalAgree: false,
        format: [],
        edo: false,
        diadocCounteragents: {
            boxId: '',
            title: '',
            fnsParticipantId: '',
            status: '',
            error: false,
            message: '',
        },
        documentManagerNumber: '',
        dateBegin: '',
        documentViceManagerNumber: '',
        documentManagerNoNumber: false,
        documentViceManagerNoNumber: false,
    };
}

export interface INormalizedFormData extends Omit<IFormDataSupplier, 'firstStep' | 'secondStep'> {
    firstStep?: Omit<
        IFirstStepFormData,
        | 'edi'
        | 'edo'
        | 'alcoIs'
        | 'diadocCounteragents'
        | 'barcodePossibility'
        | 'nds'
        | 'personalAgree'
        | 'stm'
        | 'documentManagerNoNumber'
        | 'documentViceManagerNoNumber'
    > & {
        edi: number;
        edo: number;
        alcoIs: number;
        diadocCounteragents: string | null;
        barcodePossibility: number;
        nds: number;
        personalAgree: number;
        stm: number;
        documentManagerNoNumber: number;
        documentViceManagerNoNumber: number;
    };
    secondStep?: Omit<ISecondStepFormData, 'signingStandardForm'> & {
        signingStandardForm: number;
    };
}

export interface IContactData extends IValue {
    required: boolean;
}

export interface IContactsResponse extends ICommonResponse {
    data: IContactData[];
}

export interface IFormSupplierResponse extends ICommonResponse {
    data: IFormDataSupplier;
}

export interface IFormSupplierRequest
    extends Omit<IFormDataSupplier, 'createdAt' | 'updatedAt' | 'sentAt'> {}

export interface ICitiesTransportSchemeData {
    id: string;
    value: string;
    isRc: boolean;
}
export interface ICitiesTransportSchemeResponse extends ICommonResponse {
    data: ICitiesTransportSchemeData[];
}

export interface ISupplierDataByNameResponse {
    options: IValueLabel[];
    result: { data: ISupplierDataByName }[];
}

export interface IBankData {
    data: {
        data: {
            bic: string;
            correspondent_account: string;
            inn: string;
            kpp: string;
        };
        unrestricted_value: string;
        value: string;
    };
}
export interface IBankDataResponse extends ICommonResponse {
    data: IBankData;
}

export interface IOrganizationTypesData extends IValueLabel {
    code: string;
}

export interface IValueLabelAlco extends IValueLabel {}

export interface IOrganizationTypesResponse extends ICommonResponse {
    data: IOrganizationTypesData[];
}

export interface IFreeDeliveryData extends IValueLabel {
    needCity: boolean;
    typicalCondition: boolean;
}

export interface IFreeDeliveryResponse extends ICommonResponse {
    data: IFreeDeliveryData[];
}

export interface ITempModeData extends IValueLabel {
    needDetail: boolean;
    typicalCondition: boolean;
}

export interface ITempModesResponse extends ICommonResponse {
    data: ITempModeData[];
}

export interface ITaxSystemData extends IValueLabel {
    payerVAT: boolean | null;
}

export interface ITaxSystemsResponse extends ICommonResponse {
    data: ITaxSystemData[];
}

export interface ICityData extends IValue {
    region: IValue;
    presence: boolean;
}

export interface ICitiesResponse extends ICommonResponse {
    data: ICityData[];
}

export interface IFileData {
    code: string;
    title: string;
    titleTemplate: string;
    linkTemplate: string;
    required: boolean;
}

export interface IFilesSystemsResponse extends ICommonResponse {
    data: IFileData[];
}
export interface IFilePostRequest {
    formData: FormData;
}
export interface IFileDelRequest {
    id: string;
    formId: string;
}

export interface IFilePostResponse extends ICommonResponse {
    data: IFileList;
}

export interface IValueLabelTypical extends IValueLabel {
    typicalCondition: boolean;
}

export interface IValueLabelTypicalResponse extends ICommonResponse {
    data: IValueLabelTypical[];
}

export interface ICommercialRulesData {
    name: string;
    title: string;
    min: number;
    max: number;
    initialValue?: number;
    typicalConditionMin: number;
    typicalConditionMax: number;
}

export interface ICommercialRulesResponse extends ICommonResponse {
    data: ICommercialRulesData[];
}

export interface IProviderEdoData {
    name: string;
    code: string;
}

export interface IProviderEdoResponse extends ICommonResponse {
    data: IProviderEdoData[];
}

export interface IDiadocCounteragentsResponse extends ICommonResponse {
    data: IDiadocCounteragents[];
}
export interface IStandardFormData {
    title: string;
    link: string;
    segments: string[];
}

export interface IStandardFormsSystemsResponse extends ICommonResponse {
    data: IStandardFormData[];
}

export interface IFormSupplierEditRequest {
    email: string;
    inn: string;
}

interface IFormSupplierEdit {
    email: string;
    inn: string;
    login: string;
    name: string;
    formDate: string;
    questionnaireRequired: boolean;
    questionnaireCanEdit: boolean;
    status: string;
    statusName: string;
    formData: IFormDataSupplier;
}

export interface IFormSupplierEditResponse extends ICommonResponse {
    data: IFormSupplierEdit;
}
