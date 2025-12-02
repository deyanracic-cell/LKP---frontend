import { ICommonResponse } from '../types';

export interface IProductGroup {
    guid: string;
    name: string;
    code: number;
}

export interface IProductGroupsResponse extends ICommonResponse {
    data: IProductGroup[];
}
