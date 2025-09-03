import { IWaresGroupsComm } from 'api/common/types';
import { ICommonResponse } from 'api/types';
import { IValueLabel } from 'types';

export interface IPartnerInfoByInnData {
    shortName: string;
    address: string;
    isSupplier: boolean; // проверки на наличие поставщика в 1с
}
export interface IPartnerInfoByInnResponse extends ICommonResponse {
    data: IPartnerInfoByInnData;
}

export interface IRegisterPartnerRequest {
    type: string;
    contract: string;
    inn: string;
    name: string;
    address: string;
    job: string;
    lastname: string;
    firstname: string;
    surname: string;
    phone: string;
    email: string;
    password: string;
    waresGroup: string[];
    services: string[];
}

export interface IWaresGroupsRegistrationResponse {
    // result: IWaresGroupsComm[]
    data: IWaresGroupsComm[];

    // options: DataNode[]
    waresType: IValueLabel[];
}
