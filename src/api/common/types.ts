import { ICommonResponse } from "api/types";
import { IValueLabel } from "types";

export interface IBanner {
  background: string
  title: string
  innerHTML: string
}

export interface IBannerResponse extends ICommonResponse {
  data: IBanner[];
}
export interface IDocument {
  title: string
  innerHTML: string
}

export interface IDocumentResponse extends ICommonResponse {
  data: IDocument;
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
export interface IWaresGroupsCommResponse {
  waresType: IValueLabel[] 
  data: IWaresGroupsComm[]
  // group: IValueLabel[] 

}