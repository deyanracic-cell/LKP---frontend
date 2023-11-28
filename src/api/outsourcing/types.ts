import { ICommonResponse } from "api/types";
import { Dayjs } from "dayjs";
import { IValue } from "types";

export interface IOutsourcingInfoResponse extends ICommonResponse {
  data: {
    creating: number;
    toBeAgreed: number;
  };
}
export interface IOutsourcingApplicationsTableRow {
  key: string;
  shop: string;
  shopId: string;
  direction: string;
  directionId: string;
  typeWork: string;
  typeWorkId: string;
  guidStringTask: string;
  guidTask: string;
  //ля конструкции Дата: outsourcingApplication IOutsourcingApplications
  [key: string]: IOutsourcingApplications | any;
}

export interface IOutsourcingApplicationsResponse {
  tableContent: IOutsourcingApplicationsTableRow[];
  typeWork: string[];
  direction: string[];
  shop: string[];
}

export interface IOutsourcingApplicationsRequest {
  supplierCode: string;
  dateFrom: string;
  dateTo: string;
  stores: string;
}

export interface IOutsourcingApplicationAddRowRequest
  extends IOutsourcingApplicationsRequest {
  typeWork: string;
  direction: string;
  store: string;
  guidStringTask: string;
  data: { employee: string; dateFrom: string; dateTo: string }[];
}

export interface IOutsourcingApplicationAddDayRequest
  extends IOutsourcingApplicationsRequest {
  typeWork: string;
  direction: string;
  store: string;
  date: string;
  guidStringTask: string;
  employees: IOutsourcingAddDayEmployeeTableRow[];
}

export interface IOutsourcingApplicationsApi {
  date: string;
  // scheduleData: IScheduleDeliveryPropsData[];
  // temporaryScheduleData: IScheduleDeliveryPropsData[];
}
// export interface IScheduleDeliveryComm {
//   date: string;
//   // isTemporarySchedule: boolean
//   scheduleData: IScheduleDeliveryPropsData[];
//   temporaryScheduleData: IScheduleDeliveryPropsData[];
// }

export interface IOutsourcingApplications {
  date: string;
  timeStart: string;
  timeEnd: string;
  comment: string;
  countFact: number;
  countPlan: number;
}

export interface IOutsourcingApplicationsTableContentApi {
  shop: IValue;
  direction: IValue;
  typeWork: IValue;
  guidStringTask: string;
  guidTask: string;
  outsourcingApplication: IOutsourcingApplications[];
}

export interface IOutsourcingEmployeesTableRow {
  employee: string;
  employeeGuid: string;
  city: string;
  cityGuid: string;
  date: string;
}

export interface IOutsourcingEmployeesResponse {
  tableContent: IOutsourcingEmployeesTableRow[];
  city: string[];
}

export interface IOutsourcingEmployeesApiResponse extends ICommonResponse {
  data: IOutsourcingEmployeesTableRow[];
}

export interface IOutsourcingEmployeesRequest {
  supplierCode: string;
  stores: string;
}

export interface IOutsourcingEmployeeAddRequest
  extends IOutsourcingEmployeesRequest {
  name: string;
  date: string;
  cityGuid: string;
}

export interface IExcelUploadOutsourcingEmployeesRequest
  extends IOutsourcingEmployeesRequest {
  data: string;
  // extension: string
}

export interface IOutsourcingEmployeeDeleteRequest
  extends IOutsourcingEmployeesRequest {
  employeeGuid: string;
}

export interface IOutsourcingPretensionsRequest {
  supplierCode: string;
  dateFrom: string;
  dateTo: string;
  stores: string;
}

export interface IOutsourcingPretensionsTableRow {
  shop: string;
  date: string;
  guid: string;
  name: string;
  number: string;
  status: string;
  responsible: string;
}

export interface IOutsourcingPretensionsTableApi {
  shop: IValue;
  date: string;
  guid: string;
  name: string;
  number: string;
  status: string;
  responsible: string;
}

export interface IOutsourcingPretensionsResponse {
  tableContent: IOutsourcingPretensionsTableRow[];
  shop: string[];
  status: string[];
  responsible: string[];
}

export interface IOutsourcingPretensionAddEmployeeBody {
  employee: string;
  direction: string;
  typeWork: string;
  date: string;
  hours: number;
}

export interface IOutsourcingPretensionAddBody {
  dateFrom: string;
  dateTo: string;
  store: string;
  comment: string;
  employees: IOutsourcingPretensionAddEmployeeBody[];
  needSendToApprove: boolean;
  pretensionId: string;
}

export interface IOutsourcingPretensionAddRequest
  extends IOutsourcingPretensionsRequest {
  data: IOutsourcingPretensionAddBody;
}

export interface IOutsourcingPretensionEmployeeTableRow {
  id: string;
  employee: string;
  employeeGuid: string;
  direction: string;
  directionGuid: string;
  typeWork: string;
  typeWorkGuid: string;
  date: string;
  countFact: number;
  countPretension: number;
}

export interface IOutsourcingSelectionEmployeesRequest {
  supplierCode: string;
  dateFrom: string;
  dateTo: string;
  store: string;
}

export interface IOutsourcingSelectionEmployeesResponse {
  tableContent: IOutsourcingPretensionEmployeeTableRow[];
  employee: string[];
  direction: string[];
  typeWork: string[];
}

export interface IOutsourcingSelectionEmployeesApi {
  employee: IValue;
  direction: IValue;
  typeWork: IValue;
  date: string;
  countFact: number;
  countPretension: number;
}

export interface IAttachmentDeleteRequest {
  applicationId: string;
  fileId: string;
}
export interface IAttachmentPostRequest {
  applicationId: string;
  name: string;
  extension: string;
  data: string;
  userUuid: string | null;
}

export interface IOutsourcingPretensionInfoApi
  extends IOutsourcingPretensionsTableApi {
  employees: IOutsourcingSelectionEmployeesApi[];
  dateFrom: string;
  dateTo: string;
  comment: string;
  canEdit: boolean;
  canSendToApprove: boolean;
}

export interface IOutsourcingPretensionInfoResponse
  extends IOutsourcingPretensionsTableRow {
  employees: IOutsourcingSelectionEmployeesResponse;
  dateFrom: Dayjs;
  dateTo: Dayjs;
  comment: string;
  canEdit: boolean;
  canSendToApprove: boolean;
}

export interface IOutsourcingAddDayEmployeeTableRow {
  key: number;
  // employee?: string;
  employeeGuid?: string;
  timeStart: string;
  timeEnd: string;
}

export interface IOutsourcingApplicationDayEmployeesApi {
  employee: IValue;
  timeStart: string;
  timeEnd: string;
}

export interface IOutsourcingApplicationDayEmployeesRequest {
  supplierCode: string;
  store: string;
  direction: string;
  typeWork: string;
  date: string;
  guidTask: string;
}

export interface IOutsourcingApplicationDayEmployeesResponse {
  data: IOutsourcingAddDayEmployeeTableRow[];
}
