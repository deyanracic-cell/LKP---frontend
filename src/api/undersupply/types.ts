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

export type BatchParametersApiType = {
    quantityOfGoods: number
    quantityOfStores: number
    quantityOfDocuments: number
}

export interface BatchParametersResponse extends CommonResponse {
  data: BatchParametersApiType | undefined;
}

export type BatchParametersRequest = {
  orderNumber: string;
  orderDate: string;
  productCode: string;
  orderStatus: string;
  receiptDate: string;
  periodStart: string;
  periodEnd: string;
};


// export interface ChangeOrderStatusResponse extends CommonResponse {
//   data: BatchParametersApiType | undefined;
// }

export type ChangeOrderStatusRequest = {
  feature: string;
  supplierCode: string;
  orderNumber: string;
  orderDate: string;
  storeCode: string;
  productCode: string;
  receiptDate: string;
  currentOrderStatus: string;
  periodStart: string;
  periodEnd: string;
  orderStatus: string;
  reasonCode: string;
  comment: string;
};
