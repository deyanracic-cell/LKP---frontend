import { ICommonResponse } from "api/types";
import { ISupplierDataByName, IValueLabel } from "types";

export interface ISupplierInfoResponse extends ICommonResponse {
  data: {
    name: string;
  };
}

export interface ISupplierDataByNameResponse {
  options:  IValueLabel[]
  result: { data: ISupplierDataByName }[]
}