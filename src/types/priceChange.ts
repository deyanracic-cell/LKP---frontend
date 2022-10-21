import { CheckboxOptionType, FormInstance } from "antd";
import { IValue } from "./common";

export enum StatusApplication {
  formation = "Формирование",
  formed = "Сформирована",
  toBeAgreed = "НаСогласовании",
  agreed = "Согласована",
  processedSupplier = "ОбработаноПоставщиком",
  rejected = "Отклонена",
  reApprove = "Пересогласование",
}

export const actionStatus = new Map([
  [
    StatusApplication.formation,
    {value:"Формирование", access: ["formation", "save", "delete", "upload", "group", "editPrice", "edit"], orderNum: 1},
  ],
  [StatusApplication.formed, {value:"Сформирована", access: ["cancelFormation", "sendToApprove", "download"], orderNum: 2}],
  [StatusApplication.toBeAgreed, {value:"На согласовании", access: ["download"], orderNum: 3}],
  [StatusApplication.agreed, {value:"Согласована", access: ["download", "reApprove"], orderNum: 4}],
  [StatusApplication.processedSupplier, {value:"Обработано поставщиком", access: [], orderNum: 5}],
  [StatusApplication.rejected, {value:"Отклонена", access: ["download", "reApprove"], orderNum: 6}],
  [StatusApplication.reApprove, {value:"Пересогласование", access: ["download", "sendToApprove", "edit",  "saveReApprove"], orderNum: 7}],
]);

export interface IStatePriceChange {
  loading: boolean;
  loadingApplications: boolean;
  loadingApplicationModal: boolean;
  waresGroup: null | IValue;
  waresGroupDisabled: boolean;
  viewApplicationAdd: boolean;
  reLoadApplications: boolean;
  reLoadWaresGroups: boolean;
  editApplicationId: string;
  applications: IApplications[];
  applicationsApi: IApplicationsApi[];
  expandedRowKeys: string[]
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
  focus:boolean;
}

export interface IApplicationsColumn {
  key: string;
  name: string;
  number: string;
  date: string;
  applicationId: string;
  focus:boolean;
}

export interface IApplications extends IApplicationsColumn {
  children: IApplicationsColumn[];
  sortStatus: number | undefined;
}

export interface IApplicationAdd {
  supplierId: string;
  applicationId: string;
}

export interface IApplicationsProps {
  loading: boolean;
  data: IApplications[];
  rowOnClick: (record: IApplications, rowIndex: number) => void;
  expandedRowKeys: string[]
  onExpand: (expanded: boolean, key: string) => void;
  editApplicationId: string
}

export interface IWaresGroupsApi {
  id: string;
  name: string;
  date: string;
  active: boolean;
}

export interface IWaresGroups {
  key: string;
  id: string;
  name: string;
  date: string;
  active: boolean;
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
  historyClick: (record: IWaresLists) => any;
  titleApplication: string;
  uploadExcel: any;
  approvalPositions: string[];
  handleClickDownloadExcel: () => void;
  reApproveClick: () => void;
  sendToApproveClick: () => void;
  cancelFormationClick: () => void;
  statusApplication: IValue;
  groupClick: () => void;
  editApplicationId: string;
  baseDocument: IValue;
  confirmSearch: (value: string, field: string) => void;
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
  // priceGroup: IValue;
  producer: string;
  regionsPrice: IRegionPriceWaresApi[];
}

export interface IWaresLists {
  id: string;
  activity: boolean;
  name: string;
  code: string;
  producer: string;
  regionsPrice: IRegionPriceWaresApi[];
}

export interface IRegionsPriceApi {
  newPrice: number;
  comment: string;
  id: string;
  lastPrice: number;
  lastDate: string;
  yearPrice: number;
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
  visible: boolean;
  closeModal: () => void;
  applyParameters: () => void;
  form: FormInstance<any>;
}

export interface IHistoryWaresLists {
  id: string;
  period: string;
  waresgroupName: string;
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
  direction: IValue;
  waresList: IWaresListsApi[];
  priceList: IValue;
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
  form: FormInstance<any>;
  regions: IValue[];
  openCommentModal: (rowIndex: number, text: string) => void;
  onInputChange: (
    key: string,
    records: { index: number; value: string | number }[]
  ) => void;
  nameNewPrice: (id: string) => string;
  copyPriceClick: (recordId: string) => void;
  copyCommentClick: (recordId: string, value: string) => void;
  onSelectFieldChange: (value: string[]) => void;
  fieldValue: string[];
}

export interface IGroupContainersProps {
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
  visible: boolean;
  closeModal: () => void;
  applyParameters: () => void;
  data: IGroupData[];
  selectedRowKeys: string[];
  setSelectedRowKeys: (selectedRowKeys: any) => void;
  copyParams: { field: string; value: string };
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
  deleteFile: (fileId: string) => void;
}