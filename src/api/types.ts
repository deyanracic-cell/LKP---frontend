import { IValue, IValueLabel } from "types";

export interface ICommonResponse {
  resultCode: number;
  messages: string[];
}
export interface IValueResponse extends ICommonResponse {
  data: IValue[];
}

export interface IExcelResponse extends ICommonResponse {
  data: string;
}

export interface IIdResponse extends ICommonResponse {
  data: {id:string};
}


export interface IValueLabelResponse extends ICommonResponse {
  data: IValueLabel[];
}

