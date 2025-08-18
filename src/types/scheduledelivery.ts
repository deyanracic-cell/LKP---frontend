/* eslint-disable */ // временное отключиь - за один раз все не поправишь // нужно постепенно
import { DateFormat, IAvailableStores, ICommon, IPeriodString } from "./common"
import { FormInstance } from "antd"
import { DateType, ISupplier, IUser, IValue } from "types"
import {
    IApplicationPreviewRequest,
    IApplicationsResponse,
    IApplicationAddRequest,
    IScheduleCommonResponse,
    IScheduleTableConditionsContent,
    ITableScheduleConditionsFilters,
} from "api/scheduleDelivery/types"
import {
    FilterValue,
    SorterResult,
    TableCurrentDataSource,
    TablePaginationConfig,
} from "antd/lib/table/interface"
import dayjs, { Dayjs } from "dayjs"
import { IDeliveryTimeList } from "../containers/services/scheduleDelivery/body/upsertApplication"
import { Dispatch, SetStateAction } from "react"

export interface IPeriodSchedule {
    startDate: DateType
    endDate: DateType
}
export interface IScheduleDeliveryDays {
    day: string
    orderDays: number
}
export interface IScheduleInitialModalContent {
    formats: string[]
    cities: string[]
    stores: string[]
    waresGroups: string[]
    producers: string[]
    tempMode: string[]
    periodicity: number
    sending: string
    weekendsOrder: string[]
    timeOrder: Dayjs | null
    dayDelivery: string[]
    itemsOrderDays: {}
    deliveryDays: IScheduleDeliveryDays[]
    productOrderDays: IScheduleDeliveryDays[]
    dateFrom: string
    dateTo: string
    temporarySchedule: boolean
}
export interface IScheduleDelivery {
    period: IPeriodString
    loading: boolean
    loadingUpsertApplication: boolean
    initialModalValue: null | IScheduleInitialModalContent
    newModalValue: null | IScheduleInitialModalContent
    reloadConditions: boolean
    reloadCommon: boolean
    reloadApplications: boolean
    sdApplicationIdUpdateTbl: string
    temporaryOrRegularSchedule: string
}

export interface IPageHeaderScheduleDeliveryForm {
    setParametersVisible: (visible: boolean) => void
    setSettingsVisible: (visible: boolean) => void
    refreshTbls: () => void
    stateCommon: ICommon
    handleClickExcel: () => void
    activeTab: string
    setActiveTab: (activeTab: string) => void
    instruction: string | null
    handleClickAddConditions: (e: any) => void
}

export interface IPageHeaderScheduleDeliveryContainerProps {
    setParametersVisible: (visible: boolean) => void
    setSettingsVisible: (visible: boolean) => void
    refreshTbls: () => void
    activeTab: string
    setActiveTab: (activeTab: string) => void
    handleClickAddConditions: (event: any) => void
}

export interface IParamsScheduleDeliveryContainerProps {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
}

export interface ISettingsScheduleDeliveryContainerProps {
    settingsVisible: boolean
    setSettingsVisible: (visible: boolean) => void
}
export interface ITabsScheduleDeliveryContainerProps {
    activeTab: string
    title: string
    setTitle: (title: string) => void
    needSetDefaultParams: boolean
    setNeedSetDefaultParams: (i: boolean) => void
    visibleModalChg: boolean
    setVisibleModalChg: (i: boolean) => void
    visibleModalCancel: boolean
    setVisibleModalCancel: (i: boolean) => void
}

// export interface IParamsScheduleDeliveryFormProps {
//   form: FormInstance<any>;
//   parametersVisible: boolean;
//   setParametersVisible: (visible: boolean) => void;
//   applyParameters: () => void;
//   setDefaultParameters: () => void;
//   period: IPeriodSchedule;
//   datePickerOnChangeHandler: (date: any, dateString: string[]) => void;
//   stateCommon: ICommon;
//   formatsParamsValue: any;
//   setFormatsParamsValue: (value: any) => void;
//   citiesParamsValue: any;
//   setCitiesParamsValue: (value: any) => void;
//   setCheckStoresValue: (value: any) => void;
// }

export interface ISettingsScheduleDeliveryFormProps {
    form: FormInstance<any>
    settingsVisible: boolean
    setSettingsVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    loading: boolean
}

export interface IScheduleSettingsData {
    crashByRegion: boolean
    crashByCity: boolean
}

export interface IScheduleTableContent {
    key: string
    orderDate: string
    orderNumber: string
    store: string
    ttnNumber: string
    receiptDatePlan: string
    receiptDateFact: string
    name: string
    code: string
    producer: string
    quantity: number
    sum: number
}

export interface ITableScheduleFormProps {
    tableContent: IScheduleCommonResponse[]
    columnsAdd: any
    loading: boolean
}

export interface ITableScheduleCondContainerProps {
    editScheduleDelivery: (row: IScheduleTableConditionsContent) => void
    cancelScheduleDelivery: (row: IScheduleTableConditionsContent) => void
}

export interface ITableScheduleConditionsFormProps {
    id: string
    tableContent: IScheduleTableConditionsContent[]
    loading: boolean
    scroll: number | string
    tableConditionsFilters: ITableScheduleConditionsFilters
    tableConditionsFiltersValue: null | ITableScheduleConditionsFilters
    onTableChange: (
        pagination: TablePaginationConfig,
        filters: Record<string, FilterValue | null>,
        sorter:
            | SorterResult<IScheduleTableConditionsContent>
            | SorterResult<IScheduleTableConditionsContent>[],
        extra: TableCurrentDataSource<IScheduleTableConditionsContent>
    ) => void
    columnsAdd: any
    isPreview: boolean
    collapsedClick: () => void
    collapsed: boolean
}

export interface IScheduleConditionsProps {
    tableConditionsContent: IScheduleTableContent[]
    handleSearch: (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => void
    handleReset: (clearFilters: () => void, confirm: () => void) => void
    loadingConditions: boolean
}

export enum PeriodsSchedule {
    week = "неделя",
    twoweek = "две недели",
    month = "месяц",
}

export const mapPeriodsSchedule = () => {
    var arr = new Map()
    arr.set(PeriodsSchedule.week, {
        startDate: dayjs().format(DateFormat.toStringDD),
        endDate: dayjs().add(7, "days").format(DateFormat.toStringDD),
    } as IPeriodString)
    arr.set(PeriodsSchedule.twoweek, {
        startDate: dayjs().format(DateFormat.toStringDD),
        endDate: dayjs().add(14, "days").format(DateFormat.toStringDD),
    } as IPeriodString)
    arr.set(PeriodsSchedule.month, {
        startDate: dayjs().format(DateFormat.toStringDD),
        endDate: dayjs().add(1, "month").format(DateFormat.toStringDD),
    } as IPeriodString)
    return arr
}

export interface ITableScheduleAppProps {
    tableContent: IApplicationsResponse[]
    loading: boolean
    newStartDate: DateType
    newEndDate: DateType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    statusParamsValue: string
    statusOnChange: any
    fromParamsValue: string
    fromOnChange: any
    spinDate: boolean
    spinStatus: boolean
    spinFrom: boolean
    scheduleApplicationEditData: (
        sdApplicationId: string,
        applicationNumber: number,
        comment: string
    ) => void
    scheduleApplicationInfo: (
        sdApplicationId: string,
        applicationNumber: number,
        statusTag: JSX.Element,
        needApprovalSupplier: boolean
    ) => void
    sendSheduleApplication: (sdApplicationId: string) => void
    deleteSheduleApplication: (sdApplicationId: string) => void
    pageSize: number
    setPageSize: (pageSize: number) => void
    user: IUser
}

export interface IScheduleApplicationContainerProps {
    visibleModalChg: boolean
    setVisibleModalChg: (visible: boolean) => void
    setTitle: (data: string) => void
    sendSheduleApplication: (sdApplicationId: string) => void
    setSdApplicationId: (sdApplicationId: string) => void
    setNeedSetDefaultParams: (needSetDefaultParams: boolean) => void
    setModalEdit: (modalEdit: boolean) => void
}

export interface IModalChangeApplicationContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    title: string
    sendSheduleApplication: (sdApplicationId: string) => void
    sdApplicationId: string
    needSetDefaultParams: boolean
    setNeedSetDefaultParams: (needSetDefaultParams: boolean) => void
    modalEdit: boolean
    previewClick: (requestData: IApplicationAddRequest) => void
}

export interface IInfoAboutDelivery {
    delivery: string
    order: string
    time: number
}

export interface IModalChangeApplicationFormProps {
    visible: boolean
    upsertLoad: boolean
    form: FormInstance<any>
    setVisible: (visible: boolean) => void
    applyParameters: (needSend: boolean) => void
    stateCommon: ICommon
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    filterStores: IAvailableStores[]
    formChange: boolean
    setFormChange: (visible: boolean) => void
    title: string
    inputList: {
        data: IDeliveryTimeList[]
        needValidate: boolean
    }
    handleAddFullClick: (lockedBy: string, weeksDay: string[]) => void
    handleAddClick: (name: string, number: number, lockedBy: string) => void
    handleRemoveClick: (name: string, lockedBy: string) => void
    handleInputChange: (e: any, index: number) => void
    modalEdit: boolean
    changeWaresGroupsForm: (value: string[]) => void
    changeProducersForm: (value: string[]) => void
    changeTempModeForm: (value: string[]) => void
    previewClick: () => void
    user: IUser
    deliveryDaysLine: string
    nearestDelivery: string | null
    setInfoAboutDelivery: Dispatch<SetStateAction<IInfoAboutDelivery[]>>
}

export enum NotCompareWithInitial {
    "comment",
    "dateFrom",

    // названия полей, которые не нужно проверять на изменение при сохранении заявки
}

export interface IModalInfoApplicationProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    applicationApproval: (approv: boolean) => void
    modalInfoParams: IModalInfoParams
}

export interface IScheduleModalInfoContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    modalInfoParams: IModalInfoParams
}
export interface IModalChangeApprovalProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    approval: boolean
    applyApproval: () => void
    form: FormInstance<any>
    loading: boolean
}

export interface IApplicationsInfoFormProps {
    user: IUser
}

export interface IApplicationDataChgApprovalApi {
    sdApplicationId: string
    approval: boolean
    comment: string
    userUuid: string | null
}

export interface ICancelScheduleCondContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    rowDelete: IScheduleTableConditionsContent
    setRowDelete: (rowDelete: any) => void
}

export interface ICancelScheduleProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    form: FormInstance<any>
    loading: boolean
    applyParameters: () => void
    closeModal: () => void
    rowDelete: IScheduleTableConditionsContent
    stateCommon: ICommon

    setFormatsParamsValue: (value: any) => void
    setCitiesParamsValue: (value: any) => void
    filterStores: IAvailableStores[]
}

export interface IModalApplicationCancelScheduleGroupFormProps {
    visible: boolean
    loading: boolean
    form: FormInstance<any>
    closeModal: () => void
    applyParameters: (needSend: boolean) => void
    stateCommon: ICommon
    setFormatsParamsValue: (value: any) => void
    setCitiesParamsValue: (value: any) => void
    filterStores: IAvailableStores[]
    sending: IValue[]
}

export interface IModalApplicationCancelScheduleGroupContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    currentSupplier: ISupplier
    setSdApplicationIdUpdateTbl: (sdApplicationId: string) => void
}

export interface ITableScheduleConditionsPreviewFormProps {
    visible: boolean
    setVisible: (visiblePreview: boolean) => void
    paramsApplicationRequest: IApplicationPreviewRequest

    tableConditionsFiltersValue: null | ITableScheduleConditionsFilters
    onTableChange: (pagination: any, filters: any) => void
}

export interface IModalConditionsPreviewContainerProps {
    visiblePreview: boolean
    setVisiblePreview: (visiblePreview: boolean) => void
    paramsApplicationRequest: IApplicationPreviewRequest
}
export interface ISelectAuthorProps {
    user: IUser
    fromParamsValue: string
    fromOnChange: any
    spin: boolean
}
export interface ISelectStatusesProps {
    statusParamsValue: string
    statusOnChange: any
    spin: boolean
}

export interface IModalInfoParams {
    sdApplicationId: string
    applicationNumber: number
    statusTag: JSX.Element
    needApprovalSupplier: boolean
}

export interface IWeekDay {
    key: string
    name: string
    fullname: string
    class: string
    number: number
}
