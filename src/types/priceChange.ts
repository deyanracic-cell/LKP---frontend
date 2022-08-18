import { CheckboxOptionType, FormInstance } from "antd";
import { IValue } from "./common";

export enum StatusApplication {
  formation = "Формирование",
  formed = "Сформирована",
  toBeAgreed = "НаСогласовании",
  agreed = "Согласована",
  rejected = "Отклонена",
  reApprove = "Пересогласование",
}

export enum StatusApplicationText {
  formation = "Формирование",
  formed = "Сформирована",
  toBeAgreed = "На согласовании",
  agreed = "Согласована",
  rejected = "Отклонена",
  reApprove = "Пересогласование",
}

export const actionStatus = new Map([
  [
    StatusApplication.formation,
    ["formation", "save", "delete", "upload", "group", "editPrice", "edit"],
  ],
  [StatusApplication.formed, ["cancelFormation", "sendToApprove", "download"]],
  [StatusApplication.toBeAgreed, ["download"]],
  [StatusApplication.agreed, ["download", "reApprove"]],
  [StatusApplication.rejected, ["download", "reApprove"]],
  [StatusApplication.reApprove, ["download", "sendToApprove", "edit"]],
]);

export interface IStatePriceChange {
  loading: boolean;
  loadingApplications: boolean;
  waresGroup: null | IValue;
  waresGroupDisabled: boolean;
  viewApplicationAdd: boolean;
  reLoadApplications: boolean;
  reLoadWaresGroups: boolean;
  editApplicationId: string;
  applications: IApplications[];
  applicationsApi: IApplicationsApi[];
}

export interface IHeaderPriceChangeComponent {
  instruction: string | null;
  handleClickExcel: (e: any) => void;
  disabledClick: (checked: boolean) => void;
  waresGroupDisabled: boolean;
  handleClickAddApplication: (e: any) => void;
  reLoad: () => void;
}

export interface IApplicationsApi {
  id: string;
  name: string;
  number: string;
  date: string;
  status: IValue;
}

export interface IApplicationsColumn {
  key: string;
  name: string;
  number: string;
  date: string;
  applicationId: string;
}

export interface IApplications extends IApplicationsColumn {
  children: IApplicationsColumn[];
}

export interface IApplicationAdd {
  supplierId: string;
  applicationId: string;
}

export interface IApplicationsProps {
  loading: boolean;
  data: IApplications[];
  rowOnClick: (record: IApplications, rowIndex: number) => void;
}

export interface IWaresGroupsApi {
  id: string;
  name: string;
  date: string;
}

export interface IWaresGroups {
  key: string;
  id: string;
  name: string;
  date: string;
}

export interface IWaresGroupsProps {
  loading: boolean;
  data: IWaresGroups[];
  rowOnClick: (record: IWaresGroups) => void;
  waresGroupState: IValue | null;
}

export interface IApplicationProps {
  loading: boolean;
  visible: boolean;
  closeModal: () => void;
  applyParameters: (status: string) => void;
  data: IWaresLists[];
  directions: CheckboxOptionType[];
  waresGroup?: string;
  activeWares: boolean;
  setActiveWares: (activeWares: boolean) => void;
  form: FormInstance<any>;

  getColumnsAdd: (regions: IValue[], approvalPosition: string[]) => any;
  regions: IValue[];
  openCommentModal: (rowIndex: number, regId: string, text: string) => void;
  // rowOnClick: ( record: IWaresLists) => any
  // applicationWaresSelected: string
  historyClick: (record: IWaresLists) => any;
  titleApplication: string;
  // beforeUpload: any;
  uploadExcel: any;
  // onChangeUpload: (info: any) => void;
  approvalPositions: string[];
  handleClickDownloadExcel: () => void;
  reApproveClick: () => void;
  sendToApproveClick: () => void;
  cancelFormationClick: () => void;
  statusApplication: IValue;
  groupClick: () => void;
  editApplicationId: string;
  baseDocument: IValue;
  confirmSearch: (value: string)=> void;
}

export interface IPriceWaresApi {
  lastPrice: number;
  lastDate: string;
  newPrice: number;
  yearPrice: number;
  comment: string;
}

export interface IRegionPriceWaresApi extends IPriceWaresApi {
  id: string;
  value: string;
  approval?: IApprovalApi[];
}

export interface IWaresListsApi {
  id: string;
  activity: boolean;
  changed?: boolean;
  name: string;
  code: string;
  producer: string;
  // commonPrice: IPriceWaresApi
  regionsPrice: IRegionPriceWaresApi[];
}

export interface IWaresLists {
  id: string;
  activity: boolean;
  name: string;
  code: string;
  producer: string;
  // lastPriceCommon: number
  // lastDateCommon: string
  // newPriceCommon: number
  // yearPriceCommon: number
  // commentCommon: string
  regionsPrice: IRegionPriceWaresApi[];
  // newPerYear: number
  // newPerCommon: number
}

export interface IRegionsPriceApi {
  newPrice: number;
  comment: string;
  id: string;
}

export interface IChangeWaresPriceApi {
  id: string;
  regions: IRegionsPriceApi[];
}

export interface IPriceChangeApplicationDataAddApi {
  direction: string;
  priceGroup: string | undefined;
  dateFrom: string;
  changeWares: IChangeWaresPriceApi[];
  supplierCode: string;
  status: string;
  comment: string;
  // applicationId: string;
}

export interface ICommentProps {
  // loading: boolean
  visible: boolean;
  closeModal: () => void;
  applyParameters: () => void;
  // data: IWaresLists[]
  // formats: CheckboxOptionType[]
  // waresGroup?: string
  // activeWares: boolean
  // setActiveWares: (activeWares: boolean) => void
  form: FormInstance<any>;

  // getColumnsAdd: ( regions: IValue[]) => any
  // regions: IValue[]
}

export interface IHistoryWaresLists {
  id: string;
  period: string;
  waresgroup: string;
  wares: string;
  region: string;
  percent: number;
  price: number;
}

export interface IHistoryProps {
  loading: boolean;
  visible: boolean;
  closeModal: () => void;
  data: IHistoryWaresLists[];
}

export interface IApprovalApi {
  position: string;
  comment: string;
  approval: boolean;
}

export interface IApplicationApi {
  id: string;
  number: string;
  comment: string;
  dateFrom: string;
  status: IValue;
  format: IValue;
  waresList: IWaresListsApi[];
  waresGroup: IValue;
  base: IValue;
}

export interface IGroupProps {
  loading: boolean;
  visible: boolean;
  closeModal: () => void;
  applyParameters: () => void;
  data: IGroupData[];
  selectedRowKeys: string[];
  setSelectedRowKeys: (selectedRowKeys: any) => void;
  // formats: CheckboxOptionType[]
  // waresGroup?: string
  // activeWares: boolean
  // setActiveWares: (activeWares: boolean) => void
  form: FormInstance<any>;

  // getColumnsAdd: ( regions: IValue[]) => any
  regions: IValue[];
  openCommentModal: (rowIndex: number, text: string) => void;
  onInputChange: (key: string, records: {index: number, value: string | number}[]) => void;
  nameNewPrice: (id: string) => string;
  copyPriceClick: (recordId: string) => void;
  copyCommentClick: (recordId: string, value: string) => void;
  onSelectFieldChange: (value: string[]) => void;
  fieldValue: string[]
}

export interface IGroupContainersProps {
  // form: FormInstance<any>
  visibleGroup: boolean;
  setVisibleGroup: (visibleGroup: boolean) => void;
  data: IWaresLists[];

  regions: IValue[];
  applicationInputChange: (key: string, records: IChangeData[]) => void;
  applicationInputChangePrice: (records: IChangePriceData[]) => void;
  formApplication: FormInstance<any>;
  nameNewPriceCommon: (id: string, regionId?: string) => string;
}

export interface IChangeData {
  index: number;
  value: string | number;
  regionId: string;
}
export interface IChangePriceData {
  index: number;
  value: string | number;
  regionId: string;
  recordId: string;
}

export interface IGroupData {
  id: string;
  name: string;
  price: number | string;
  comment: string;
}

export interface IGroupCopyProps {
//   loading: boolean;
  visible: boolean;
  closeModal: () => void;
  applyParameters: () => void;
  data: IGroupData[];
  selectedRowKeys: string[];
  setSelectedRowKeys: (selectedRowKeys: any) => void;
  copyParams: {field: string, value: string}
}
export interface IAttachmentsData {
  id: string;
  name: string;
  date: string;
  author: string;
}


export interface IAttachmentsProps {
  data: IAttachmentsData[];
  uploadFile: any;
  deleteFile: (fileId: string)=> void;
}
