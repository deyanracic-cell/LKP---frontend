import { FormInstance } from 'antd'
import { DateType, ISupplier, IUser, IValue } from 'types'
import moment, { Moment } from 'moment'
import { ICommon, IPeriod } from './common'

export interface IAvailableStores extends IValue {
    city: IValue
    format: IValue
    region: IValue
}

export interface IPeriodSchedule {
    startDate: DateType
    endDate: DateType
}

export interface IPossibleOptions {
    waresGroupId: string
    producerId: string
    tempModeId: string
}

export interface IScheduleDelivery {
    period: IPeriodSchedule
    loading: boolean
    loadingUpsertApplication: boolean
    initialModalValue: null | IScheduleInitialModalContent
    newModalValue: null | IScheduleInitialModalContent
    reloadConditions: boolean
    reloadCommon: boolean
    reloadApplications: boolean
    possibleOptions: IPossibleOptions[]
    temporaryPeriod: IPeriod | undefined
}

export interface IPageHeaderScheduleDeliveryForm {
    setParametersVisible: (visible: boolean) => void
    setSettingsVisible: (visible: boolean) => void
    refreshTbls: () => void
    user: IUser
    stateSchedule: IScheduleDelivery
    stateCommon: ICommon
    handleClickExcel: (e: any) => void
    activeTab: string
    instruction: string | null
    handleClickAddConditions: (e: any) => void
}

export interface IPageHeaderScheduleDeliveryContainerProps {
    setParametersVisible: (visible: boolean) => void
    setSettingsVisible: (visible: boolean) => void
    refreshTbls: () => void
    currentSupplier: ISupplier
    // status: StatusType
    period: IPeriodSchedule
    user: IUser
    stateSchedule: IScheduleDelivery
    stateCommon: ICommon
    activeTab: string
    handleClickAddConditions: (event: any) => void
}

export interface IParamsScheduleDeliveryContainerProps {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    period: IPeriodSchedule
    stateSchedule: IScheduleDelivery
    stateCommon: ICommon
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
    period: IPeriodSchedule
    currentSupplier: ISupplier
    user: IUser
    stateSchedule: IScheduleDelivery
    activeTab: string
    setActiveTab: (activeTab: string) => void
    title: string
    setTitle: (title: string) => void
    needSetDefaultParams: boolean
    setNeedSetDefaultParams: (i: boolean) => void
    visibleModalChg: boolean
    setVisibleModalChg: (i: boolean) => void
    visibleModalCancel: boolean
    setVisibleModalCancel: (i: boolean) => void
}

export interface IParamsScheduleDeliveryFormProps {
    form: FormInstance<any>
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    period: IPeriodSchedule
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    stateSchedule: IScheduleDelivery
    stateCommon: ICommon
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    setCheckStoresValue: (value: any) => void
}

export interface ISettingsScheduleDeliveryFormProps {
    form: FormInstance<any>
    settingsVisible: boolean
    setSettingsVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    settingsData: IScheduleSettingsData
    loading: boolean
    disabledRegion: boolean
    disabledCity: boolean
    onChangeSwitch: (checked: boolean, name: string) => void
}

export interface IScheduleSettingsData {
    crashByRegion: boolean
    crashByCity: boolean
}

export interface IScheduleDeliverySettingsEditApi {
    login: string | null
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
    tableContent: IScheduleTableContent[]
    columnsAdd: any
    loading: boolean
}

export interface ITableScheduleFormContainerProps {
    period: IPeriodSchedule
    user: IUser
    stateSchedule: IScheduleDelivery
}

export interface ITableScheduleCondContainerProps {
    user: IUser
    stateSchedule: IScheduleDelivery
    editScheduleDelivery: (row: IScheduleTableConditionsContent) => void
    cancelScheduleDelivery: (row: IScheduleTableConditionsContent) => void
    getTableConditionsContent: (data: IScheduleTableConditionsContentApi[]) => {
        data: IScheduleTableConditionsContent[]
        filter: ITableScheduleConditionsFilters
    }
}

export interface ITableScheduleConditionsFilters {
    format: string[] | null
    region: string[] | null
    city: string[] | null
    store: string[] | null
    waresGroup: string[] | null
    producer: string[] | null
    sending: string[] | null
}

export interface ITableScheduleConditionsFormProps {
    id: string
    tableContent: IScheduleTableConditionsContent[]
    loading: boolean
    // editScheduleDelivery: (
    //     row: IScheduleTableConditionsContent,
    // ) => void
    // cancelScheduleDelivery: (
    //     row: IScheduleTableConditionsContent,
    // ) => void
    scroll: number | string
    tableConditionsFilters: ITableScheduleConditionsFilters
    tableConditionsFiltersValue: null | ITableScheduleConditionsFilters
    onTableChange: (pagination: any, filters: any) => void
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

export interface IScheduleDeliveryPropsData {
    dateOrder: string
    timeOrder: string
    sending: IValue
    waresGroups: IValue[]
    producers: IValue[]
    tempMode: IValue[]
}

export interface IScheduleDeliveryComm {
    date: string
    isTemporarySchedule: boolean
    propsData: IScheduleDeliveryPropsData[]
}

export interface IScheduleTableContentApi extends IValue {
    city: IValue
    format: IValue
    scheduleDelivery: IScheduleDeliveryComm[]
}

export interface IScheduleDeliveryDays {
    day: string
    orderDays: number
}

export interface IScheduleTableConditionsContentApi {
    storeList: IAvailableStores[]
    waresGroups: IValue[]
    producers: IValue[]
    periodicity: { value: number; name: string }
    weekendsOrder: string
    timeOrder: string
    sending: IValue
    tempMode: IValue[]
    dateFrom: string
    dateTo: string
    isTemporarySchedule: boolean
    deliveryDays: IScheduleDeliveryDays[]
}

export interface IScheduleTableConditionsContent {
    key: number
    arrStores: string[]
    arrCities: string[]
    arrFormats: string[]
    arrRegions: string[]
    waresGroups: IValue[]
    valueWaresGroups: string[]
    producers: IValue[]
    valueProducers: string[]
    periodicityString: string
    periodicity: { value: number; name: string }
    weekendsOrder: string
    timeOrder: string
    sending: IValue
    sendingValue: string
    tempMode: IValue[]
    arrObjCities: IValue[]
    arrObjFormats: IValue[]
    storeList: IAvailableStores[]
    deliveryDays: IScheduleDeliveryDays[]
    dateFromTo: string
    dateFrom: string
    dateTo: string
    isTemporarySchedule: boolean
    rowClass: string
}

export enum PeriodsSchedule {
    week = 'Неделя',
    twoweek = '2 Недели',
    month = 'Месяц',
    // test = 'Тестовый'
}

export const mapPeriodsSchedule = () => {
    var arr = new Map()
    arr.set(PeriodsSchedule.week, {
        startDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(7, 'days'),
            dateString: moment().add(7, 'days').format('DD-MM-YYYY'),
        } as DateType,
    } as IPeriodSchedule)
    arr.set(PeriodsSchedule.twoweek, {
        startDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(14, 'days'),
            dateString: moment().add(14, 'days').format('DD-MM-YYYY'),
        } as DateType,
    } as IPeriodSchedule)
    arr.set(PeriodsSchedule.month, {
        startDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(1, 'month'),
            dateString: moment().add(1, 'month').format('DD-MM-YYYY'),
        } as DateType,
    } as IPeriodSchedule)
    return arr
}

//---------------------------------------------------------
//Schedule APPLICATION

export interface IScheduleTableApplication {
    sdApplicationId: string
    key: string
    number: number
    date: string
    status: IScheduleTableStatus
    author: string
    comment: string
    statusClass: string
    needApprovalSupplier: boolean
    commentStatus: string
    authorIsSupplier: boolean
    // orderDays: number
}

export interface IScheduleTableStatus {
    value: string
    class: string
    editable: boolean
}
export interface IScheduleTableApplicationContentApi {
    id: string
    number: number
    date: string
    status: { id: string; value: string; editable: boolean }
    author: IValue
    comment: string
    needApprovalSupplier: boolean
    commentStatus: string
    authorIsSupplier: boolean
    // orderDays: number
}

export interface ITableScheduleAppProps {
    tableContent: IScheduleTableApplication[]
    loading: boolean
    newStartDate: DateType
    newEndDate: DateType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    appStatuses: IValue[]
    appFrom: IValue[]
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
        statusTag: any
    ) => void
    sendSheduleApplication: (sdApplicationId: string) => void
    setNeedApprovalSupplier: (needApprovalSupplier: boolean) => void
    deleteSheduleApplication: (sdApplicationId: string) => void
    pageSize: number
    setPageSize: (pageSize: number) => void
}

export interface IScheduleApplicationContainerProps {
    period: IPeriodSchedule
    currentSupplier: ISupplier
    user: IUser
    stateSchedule: IScheduleDelivery
    visibleModalChg: boolean
    setVisibleModalChg: (visible: boolean) => void
    setTitle: (data: string) => void
    sendSheduleApplication: (sdApplicationId: string) => void
    sdApplicationIdUpdateTbl: string
    setSdApplicationIdUpdateTbl: (sdApplicationId: string) => void
    setSdApplicationId: (sdApplicationId: string) => void
    setNeedSetDefaultParams: (needSetDefaultParams: boolean) => void
    setModalEdit: (modalEdit: boolean) => void
}

export interface IModalChangeApplicationContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    stateSchedule: IScheduleDelivery
    currentSupplier: ISupplier
    title: string
    sendSheduleApplication: (sdApplicationId: string) => void
    setSdApplicationIdUpdateTbl: (sdApplicationId: string) => void
    sdApplicationId: string
    needSetDefaultParams: boolean
    setNeedSetDefaultParams: (needSetDefaultParams: boolean) => void
    modalEdit: boolean
    sending: IValue[]
    previewClick: (requestData: IScheduleApplicationAddApi) => void
}

export interface IModalChangeApplicationFormProps {
    visible: boolean
    upsertLoad: boolean
    form: FormInstance<any>
    setVisible: (visible: boolean) => void
    applyParameters: (needSend: boolean) => void
    setDefaultParameters: () => void
    stateSchedule: IScheduleDelivery
    stateCommon: ICommon
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    filterStores: IAvailableStores[]
    sending: IValue[]
    formChange: boolean
    setFormChange: (visible: boolean) => void
    title: string
    inputList: { name: string; number: number; orderDays: number }[] | []
    handleAddFullClick: () => void
    handleAddClick: (name: string, number: string) => void
    handleRemoveClick: (name: string) => void
    handleInputChange: (e: any, index: number) => void
    modalEdit: boolean
    changeWaresGroupsForm: (value: string[]) => void
    changeProducersForm: (value: string[]) => void
    changeTempModeForm: (value: string[]) => void
    previewClick: () => void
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
    timeOrder: Moment | null
    // countDaysDelivery: number
    dayDelivery: string[]
    dateFrom: string
    dateTo: string
    temporarySchedule: boolean
    itemsOrderDays: {}
    deliveryDays: IScheduleDeliveryDays[]
}

export interface IScheduleApplicationDataAddApi {
    storeList: string
    waresGroups: string
    producers: string
    tempMode: string
    periodicity: number
    weekendsOrder: string
    timeOrder: string
    sending: string
    comment: string
    dateFrom: string
    dateTo: string
    deliveryDays: IScheduleDeliveryDays[]
}

export interface IScheduleApplicationAddApi {
    oldData: IScheduleApplicationDataAddApi | null
    newData: IScheduleApplicationDataAddApi
    supplierCode: string
    sdApplicationId: string
    userUuid: string | null
}

export interface IScheduleApplicationSendApi {
    sdApplicationId: string
    userUuid: string | null
}

export interface IScheduleApplicationDeleteApi {
    sdApplicationId: string
    userUuid: string | null
}

export enum NotCompareWithInitial {
    'comment',
    'dateFrom',

    // названия полей, которые не нужно проверять на изменение при сохранении заявки
}

export interface IScheduleApplicationDataApi {
    oldData: IScheduleTableConditionsContentApi
    newData: IScheduleTableConditionsContentApi
    sdApplicationId: string
    isApplicationAddDelete: boolean
}

export interface IModalInfoApplicationProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    title: string
    info: IScheduleTableApplicationInfo[]
    loading: boolean
    needApprovalSupplier: boolean
    applicationApproval: (approv: boolean) => void
}

export interface IModalChangeApprovalProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    approval: boolean
    applyApproval: () => void
    form: FormInstance<any>
    loading: boolean
}

export interface IScheduleTableApplicationInfo {
    key: number
    name: string
    stores: JSX.Element
    cities: JSX.Element
    formats: JSX.Element
    waresGroups: JSX.Element
    producers: JSX.Element
    periodicity: JSX.Element
    weekendsOrder: JSX.Element
    timeOrder: JSX.Element
    sending: JSX.Element
    tempMode: JSX.Element
    deliveryDays: JSX.Element
}

export interface IApplicationsInfoFormProps {
    applicationsInfo: {
        // reportingDate: string
        creating: string
        toBeAgreed: string
        toBeAgreedSupplier: string
        toBeAgreedManager: string
        overdue: string
    }
    loading: boolean
    path: string
    supplier: string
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
    setSdApplicationIdUpdateTbl: (id: string) => void
    sending: IValue[]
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
    sending: IValue[]
}

export interface IScheduleCancelApi {
    dateFrom: string
    comment: string
    storeList: string
    waresGroups: string
    producers: string
    tempMode: string
    supplierCode: string
    userUuid: string | null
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
    tableContent: IScheduleTableConditionsContent[]
    loading: boolean
    // scroll: number
    visible: boolean
    closeModal: () => void
    tableConditionsFilters: ITableScheduleConditionsFilters

    tableConditionsFiltersValue: null | ITableScheduleConditionsFilters
    onTableChange: (pagination: any, filters: any) => void
}

export interface IModalConditionsPreviewContainerProps {
    tableConditionsPreviewContent: IScheduleTableConditionsContent[]
    visiblePreview: boolean
    loadingConditionsPreview: boolean
    closePreview: () => void
    tableConditionsFilters: ITableScheduleConditionsFilters
}
