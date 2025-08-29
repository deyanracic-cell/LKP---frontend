/* eslint-disable */

import { ICommonResponse } from 'api/types';
import { DateFormat, ISupplierDataByName, IValue, IValueLabel } from 'types';

export interface IFormSupplierActiveRequest {
    userLogin: string | null;
    // currentSupplier: string;
}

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
export interface IFormSupplierActiveData {
    corportalData: ICorportalFormStatusData;
    formData: ISaveFormPostRequest;
    statusName: string;
}
export interface IFormSupplierActiveResponse extends ICommonResponse {
    data: IFormSupplierActiveData;
}

export interface IFormSupplierResponse extends ICommonResponse {
    data: ISaveFormPostRequest;
}

export interface ICitiesTransportSchemeData {
    id: string;
    value: string;
    isRc: boolean;
}
export interface ICitiesTransportSchemeResponse extends ICommonResponse {
    data: ICitiesTransportSchemeData[];
}

export interface ISupplierInfoResponse extends ICommonResponse {
    data: {
        name: string;
    };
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

export interface IContactData extends IValue {
    required: boolean;
}

export interface IContactsResponse extends ICommonResponse {
    data: IContactData[];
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

export interface IFilePostData {
    id: string;
    codeFile: string;
    pathAbs: string;
    pathReal: string;
    pathUser: string;
    fileUserName: string;
    hash: string;
}

export interface IFilePostResponse extends ICommonResponse {
    data: IFilePostData;
}
export class SaveFormPost implements ISaveFormPostRequest {
    formId = '';
    currentSupplier = '';
    userLogin = '';
    status = '';
    firstStep = {
        fullName: '',
        shortName: '',
        type: '',
        holdingName: '',
        previousName: '',
        inn: '',
        kpp: '',
        ogrn: '',
        okpo: '',
        nds: false,
        taxWay: '',
        companyCreatedDate: '',
        jurAddr: '',
        officeAddr: '',
        postAddr: '',
        site: '',
        mainCurrentAccount: '',
        bank: '',
        correspondentAccount: '',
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
        dateBegin: '',
        dateBeginDover: '',
        documentManagerNoNumber: false,
        documentManagerNumber: '',
        documentViceManager: '',
        documentViceManagerNoNumber: false,
        documentViceManagerNumber: '',
        employees: [],
        alcoIs: false,
        alcoLicensingSeries: '',
        alcoLicensingNumber: '',
        alcoLicensingAuth: '',
        alcoDateRange: [],
        alcoTable: [],
        waresGroups: [],
        mercuryGuid: '',
        stm: false,
        commercialOffer: '',
        edi: false,
        barcodePossibility: false,
        // schemeTable: [],
        // contactOfProviderTable: [],
        // freeDelivery: "",
        // deliveryCity: "",
        // pallet: false,
        // palletsReturn: false,
        // temperature: "",
        // temperatureDetail: "",
        personalAgree: false,
        edo: '',
        format: [],
        diadocCounteragents: {
            boxId: '',
            title: '',
            fnsParticipantId: '',
            status: '',
            error: false, // уточнить про это поле
            message: '',
        },
    };
}
export interface IDiadocCounteragent {
    boxId: string;
    title: string;
    fnsParticipantId: string;
    status: string;
    error: boolean;
    message: string | null;
}
export interface ISaveFormPostFirstStep {
    fullName: string;
    shortName: string;
    type: string;
    holdingName: string;
    previousName: string;
    inn: string;
    kpp: string;
    ogrn: string;
    okpo: string;
    nds: boolean;
    taxWay: string;
    companyCreatedDate: string;
    jurAddr: string;
    officeAddr: string;
    postAddr: string;
    site: string;
    mainCurrentAccount: string;
    bank: string;
    correspondentAccount: string;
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
    documentViceManagerNoNumber: boolean;
    documentViceManagerNumber: string;
    dateBegin: string;
    dateBeginDover: string;
    employees: IEmployee[];
    alcoIs: boolean;
    alcoLicensingSeries: string;
    alcoLicensingNumber: string;
    alcoLicensingAuth: string;
    alcoDateRange: DateFormat.toStringDDDot[];
    alcoTable: IAlcoTable[];
    waresGroups: IWaresGroupForm[];
    mercuryGuid: string;
    stm: boolean;
    commercialOffer: string;
    edi: boolean;
    barcodePossibility: boolean;
    // schemeTable: ISchemeTable[];
    // contactOfProviderTable: IContactOfProviderTable[];
    // freeDelivery: string;
    // deliveryCity: string;
    // pallet: boolean;
    // palletsReturn: boolean;
    // temperature: string;
    // temperatureDetail: string;
    personalAgree: boolean;
    edo: string;
    format: string[];

    // в новой реализации неактуально
    // providerEdo?: string
    // idEdo?: string
    diadocCounteragents: IDiadocCounteragent;
}
export interface ISaveFormPostFourthStep {
    fileList?: IFilePostData[];
}
export interface ISaveFormPostSecondStep {
    schemeTable: ISchemeTable[];
    contactOfProviderTable: IContactOfProviderTable[];
    freeDelivery: string;
    deliveryCity: string;
    pallet: boolean;
    palletsReturn: boolean;
    temperature: string;
    temperatureDetail: string;
    signingStandardForm: boolean;
}
export interface ISaveFormPostThirdStep {
    deferment_of_payment: number;
    transfer_of_ownership: number;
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
// export interface ISaveFormPostThirdStep {
//     defermentOfPayment: number
//     transferOfOwnership: number
//     underSupplyGoods: number
//     underSupplyPromo: number
//     serviceForOrders: number
//     penaltyPaymentPremiums: number
//     penaltyPaymentGoods: number
//     penaltyShipmentAlco: number
//     penaltyAlcoWarehouse: number
//     penaltyLoadedPallet: number
//     penaltyWrongDataSupplier: number
//     penaltyWrongDataGoods: number
//     penaltyForgeryGoods: number
//     priceFixingPeriod: number
//     periodChangesGoods: number
//     periodTerminationContract: number
// }
export interface ISaveFormPostRequest {
    formId: string;
    currentSupplier: string;
    userLogin: string;
    status: string;
    firstStep: ISaveFormPostFirstStep;
    secondStep?: ISaveFormPostSecondStep;
    thirdStep?: ISaveFormPostThirdStep;
    fourthStep?: ISaveFormPostFourthStep;
    // edo: string
    // format: string
    // providerEdo: string
    // idEdo: string
    // priority: boolean
}

interface IAlcoTable {
    adr: string;
    kpp: string;
    square: string;
}

export interface IWaresGroupForm {
    waresFood: string;
    groupType: string;
    priority: boolean;
    segmentType: string;
    brands: string;
    status: string;
    segments: string[];
}

export interface ISchemeTable {
    where: string;
    way: string;
    min: string;
    percent: string;
    days: string;
    cond: string;
}

export interface IContactOfProviderTable {
    producer: string;
    segment: string;
    city: string;
    fio: string;
    email: string;
    phone: string;
    timeRange: string[];
}

export interface IEmployee {
    code: string;
    post: string;
    job: string;
    fio: string;
    phone: string;
    email: string;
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
    data: IDiadocCounteragent[];
}
export interface IStandardFormData {
    title: string;
    link: string;
    segments: string[];
}

export interface IStandardFormsSystemsResponse extends ICommonResponse {
    data: IStandardFormData[];
}
