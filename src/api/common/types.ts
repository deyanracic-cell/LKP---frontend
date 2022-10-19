import { ICommonResponse } from "api/types";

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