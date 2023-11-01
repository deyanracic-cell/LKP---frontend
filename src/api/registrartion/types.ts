import { DataNode } from "antd/lib/tree";
import { ICommonResponse } from "api/types";

export interface IPartnerInfoByInnResponse extends ICommonResponse {
  data: {
    shortName: string;
    address: string;
  };
}

export interface IRegisterPartnerRequest {
  type: string
  contract: string
  inn: string
  name: string
  address: string
  job: string
  lastname: string
  firstname: string
  surname: string
  phone: string,
  email: string
  password: string
  waresGroup:string[]
  services: string[]

}
export interface IWaresGroupsComm {
  groupId: string
  groupName: string
  groupCode: string
  waresType: string
  groupTypeId: number
  groupTypeName: string
  mercury: boolean
  segments: number[]
}

export interface IWaresGroupsCommResponse  {
  result: IWaresGroupsComm[];
  options: DataNode[]
}