import { IValue } from "types";

export interface CommonResponse {
    resultCode: number;
    messages: string[]
  }
  export interface IValueResponse extends CommonResponse {
    data: IValue[]
  }