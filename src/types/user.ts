export interface ISupplier {
    id: string;
    value: string;
}

export interface IUnAuthUser {
    login: string | null;
    notUsePhone: boolean | null;
    phone: string | null;
    smsWasSend: boolean | null;
    showPhone: boolean | null;
    showPassword: boolean | null;
}

export interface IUser {
    login: string | null;
    uuid: string | null;
    email: string | null;
    avatar: string | null;
    name: string | null;
    roles: string[];
    suppliers: ISupplier[];
    currentSupplier: ISupplier;
    // notUsePhone: boolean | null
    phone: string | null;
    smsWasSend: boolean | null;
    unauth: IUnAuthUser;
    objLegitimacy: [];
    needChkLegitimacy: boolean;
    questionnaireRequired: boolean;
    questionnaireCanEdit: boolean;
    lkp_1cUrl: string | null;
    inn: string;
    type: string;
    isAvailable1C: boolean;
}

export type SetUserCurrentSupplierActionType = {
    type: string;
    payload: ISupplier;
};

export type SetUserActionType = {
    type: string;
    payload: IUser;
};
