import { ICommonResponse } from 'api/types';
import { IValueLabel } from 'types';

export interface IBanner {
    background: string;
    title: string;
    innerHTML: string;
}

export interface IBannerResponse extends ICommonResponse {
    data: IBanner[];
}

export interface IDocument {
    title: string;
    innerHTML: string;
}

export interface IDocumentResponse extends ICommonResponse {
    data: IDocument;
}

export interface IWaresGroupsComm {
    groupId: string;
    groupName: string;
    paymentDeferment: number;
    groupCode: string;
    waresType: string;
    groupTypeId: string;
    groupTypeName: string;
    mercury: boolean;
    segments: string[];
}

export interface IWaresGroupsCommResponse {
    waresType: IValueLabel[];
    data: IWaresGroupsComm[];
    // group: IValueLabel[]
}

interface ITutorials {
    id: string;
    title: string;
    url: string;
}

export interface ITutorialsResponse extends ICommonResponse {
    data: ITutorials[];
}

export interface ILegitimacy {
    id: string;
    name: string;
    html: string;
    priority: number;
}
