import { ICommonResponse } from "api/types";

export interface IPartnerTypesResponse {
  value: string;
  label: string;
}
export interface IPartnerInfoByInnResponse extends ICommonResponse {
  data: {
    name: string;
    address: string;
  };
}
