import { DateType, UploadCustomRequestType } from "types";
import { ICommon, IValue } from "./common";
import { IOutsourcingApplicationsTableRow, IOutsourcingEmployeesTableRow } from "api/outsourcing/types";
import { FormInstance } from "antd";

export interface IPeriodOutsourcing {
  startDate: DateType;
  endDate: DateType;
}

export interface IOutsourcingState {
  period: IPeriodOutsourcing;
  loading: boolean;
  // reloadConditions: boolean;
  // reloadCommon: boolean;
  reloadApplications: boolean;
  reloadEmployees: boolean;
  reloadPretensions: boolean;
  viewAddEmployee: boolean;
}

export interface IPageHeaderOutsourcingComponentProps {
  setParametersVisible: (visible: boolean) => void;
  // setSettingsVisible: (visible: boolean) => void;
  refreshTbls: () => void;
  stateCommon: ICommon;
  // handleClickExcel: (e: any) => void;
  activeTab: string;
  instruction: string | null;
  handleClickAddEmployee: (e: any) => void;
  uploadFileEmployees: (options: any) => void;
}

export interface IPageHeaderOutsourcingContainerProps {
  setParametersVisible: (visible: boolean) => void;
  // setSettingsVisible: (visible: boolean) => void;
  refreshTbls: () => void;
  activeTab: string;
  // handleClickAddConditions: (event: any) => void;
}
export interface ITabsOutsourcingContainerProps {
  activeTab: string;
  setActiveTab: (activeTab: string) => void;
  // title: string;
  // setTitle: (title: string) => void;
  // needSetDefaultParams: boolean;
  // setNeedSetDefaultParams: (i: boolean) => void;
  // visibleModalChg: boolean;
  // setVisibleModalChg: (i: boolean) => void;
  // visibleModalCancel: boolean;
  // setVisibleModalCancel: (i: boolean) => void;
}
export interface IOutsourcingApplicationsContainerProps {

}


export interface IOutsourcingApplicationsComponentProps {
  tableContent: IOutsourcingApplicationsTableRow[];
  columnsAdd: any;
  loading: boolean;
  filterListTypeWork: string[]
  filterListDirection: string[]
  filterListShop: string[]
}


export interface IOutsourcingEmployeesComponentProps {
  tableContent: IOutsourcingEmployeesTableRow[];
  loading: boolean;
  filterListCity: string[]
  deleteEmployee: (record: IOutsourcingEmployeesTableRow) => void;
}


export interface IOutsourcingEmployeeAddComponentProps {
  visible: boolean;
  loading: boolean;
  close: () => void;
  applyParameters: () => void;
  form: FormInstance<any>;
  listCities: IValue[]
}