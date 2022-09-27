import { CommonResponse } from "api/types";

export interface ExcelDownloadResponse extends CommonResponse {
  data: string;
}

export type ExcelDownloadRequest = {
  orderStatus: string;
  supplierCode: string;
  storeCode: string;
  itemCode: string;
  orderNumber: string;
  orderDate: string;
};

export interface ExcelUploadResponse extends CommonResponse {
  data: string;
}

export type ExcelUploadRequest = {
  isSupplier: boolean;
  data: string;
};
