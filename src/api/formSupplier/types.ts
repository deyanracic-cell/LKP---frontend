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

export interface IOrganizationTypesData extends IValueLabel {
  code: string
}

export interface IOrganizationTypesResponse extends ICommonResponse {
  data: IOrganizationTypesData[];
}

export interface IFreeDeliveryData extends IValueLabel {
  needCity: boolean
}

export interface IFreeDeliveryResponse extends ICommonResponse {
  data: IFreeDeliveryData[];
}

export interface ITempModeData extends IValueLabel {
  needDetail: boolean
}

export interface ITempModesResponse extends ICommonResponse {
  data: ITempModeData[];
}

export interface ITaxSystemData extends IValueLabel {
  payerVAT: boolean
}

export interface ITaxSystemsResponse extends ICommonResponse {
  data: ITaxSystemData[];
}