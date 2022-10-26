import { useEffect, useState, useRef, Fragment } from 'react'
import {
    IAvailableStores,
    DateType,
    IValue,
    IScheduleApplicationContainerProps,
    IScheduleApplicationDataApi,
    IApplicationDataChgApprovalApi,
    IScheduleApplicationDeleteApi,
    IScheduleInitialModalContent,
    IScheduleTableApplicationContentApi,
    IScheduleTableApplicationInfo,
    IScheduleTableApplication,
    IScheduleTableConditionsContentApi,
    IScheduleDeliveryDays,
} from 'types'
import { TableScheduleApplication } from 'components/services/scheduleDelivery/body/applications'
import { checkFetchResponse, openNotification } from 'modules/common'
import {
    SCHEDULE_APPLICATIONS_FROM,
    SCHEDULE_APPLICATIONS_STATUS,
    SCHEDULE_APPLICATIONS_TABLE,
    SCHEDULE_APPLICATION_CHANGE_APPROVAL,
    SCHEDULE_APPLICATION_DATA,
    SCHEDULE_APPLICATION_DELETE,
    SCHEDULE_APPLICATION_INFO_DATA,
} from 'modules/endpoints'
import { useFetch } from 'hooks'
import moment from 'moment'
import { ModalInfoApplicationComponent } from 'components/services/scheduleDelivery/body/applications/info'
import { Form, Space, Tag } from 'antd'
import scrollIntoView from 'scroll-into-view'
import { ModalChangeApproval } from 'components/services/scheduleDelivery/body/applications/changeApproval'
import { scheduleDeliveryActions } from 'redux/actions'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { getScrollPaginationTable } from 'modules/utils'

export const ScheduleApplicationContainer: React.FC<
    IScheduleApplicationContainerProps
> = (props) => {
    const dispatch = useDispatch()
    const stateCommon = useSelector((state: IRootState) => state.common)
    const [loading, setLoading] = useState(false)
    const [loadingInfoModal, setLoadingInfoModal] = useState(false)
    const [visibleModalChangeApproval, setVisibleModalChangeApproval] =
        useState(false)
    const [appStatuses, setAppStatuses] = useState([])
    const [appFrom, setAppFrom] = useState([])
    const [tableContent, setTableContent] = useState(
        [] as IScheduleTableApplication[]
    )
    const [statusParamsValue, setStatusParamsValue] = useState('None')
    const [fromParamsValue, setFromParamsValue] = useState('None')
    const initialDate = {
        start: {
            moment: moment().add(-1, 'month'),
            dateString: moment().add(-1, 'month').format('DD-MM-YYYY'),
        } as DateType,
        end: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
    }

    const [newStartDate, setNewStartDate] = useState(initialDate.start)
    const [newEndDate, setNewEndDate] = useState(initialDate.end)
    const [comment, setComment] = useState('')

    const timer = useRef(null)
    const timerMs = 1000
    const [spinDate, setSpinDate] = useState(true)
    const [spinStatus, setSpinStatus] = useState(true)
    const [spinFrom, setSpinFrom] = useState(true)

    const [visibleModalInfo, setVisibleModalInfo] = useState(false)
    const [titleInfoModal, setTitleInfoModal] = useState(false as any)
    const [sdAuthorId, setSdAuthorId] = useState('')
    const [infoModal, setInfoModal] = useState(
        [] as IScheduleTableApplicationInfo[] | []
    )

    const [needApprovalSupplier, setNeedApprovalSupplier] = useState(false)
    const [approval, setApproval] = useState(false)
    const [loadingChangeApproval, setLoadingChangeApproval] = useState(false)
    const [form] = Form.useForm()
    const [pageSize, setPageSize] = useState(10)

    const {
        response: scheduleApplicationsResponse,
        performFetch: scheduleApplicationsPerformFetch,
    } = useFetch(SCHEDULE_APPLICATIONS_TABLE)

    const {
        response: scheduleApplicationsStatusResponse,
        performFetch: scheduleApplicationsStatusPerformFetch,
    } = useFetch(SCHEDULE_APPLICATIONS_STATUS)

    const {
        response: scheduleApplicationsFromResponse,
        performFetch: scheduleApplicationsFromPerformFetch,
    } = useFetch(SCHEDULE_APPLICATIONS_FROM)

    const {
        response: scheduleApplicationEditDataResponse,
        performFetch: scheduleApplicationEditDataPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_DATA)

    const {
        response: scheduleApplicationInfoDataResponse,
        performFetch: scheduleApplicationInfoDataPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_DATA)

    const {
        response: scheduleApplicationDataResponse,
        performFetch: scheduleApplicationDataPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_INFO_DATA)

    useEffect(() => {
        scheduleApplicationsStatusPerformFetch()
        scheduleApplicationsFromPerformFetch({
            parameters: { supplierCode: props.user.currentSupplier.id },
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.user.currentSupplier.id])

    useEffect(() => {
        let pagePagination = getScrollPaginationTable(
            'applications-div',
            'application-table'
        ).pagination
        if (pagePagination) {
            setPageSize(pagePagination)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tableContent])

    useEffect(() => {
        if (props.stateSchedule.reloadApplications) {
            refreshTableScheduleApplications()
            dispatch(scheduleDeliveryActions.setReloadApplications(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.stateSchedule.reloadApplications])

    useEffect(() => {
        const checkResult = checkFetchResponse(
            scheduleApplicationsStatusResponse
        )
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setAppStatuses(checkResult.data)
        setLoading(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scheduleApplicationsStatusResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleApplicationsFromResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setAppFrom(checkResult.data)
        setLoading(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scheduleApplicationsFromResponse])

    useEffect(() => {
        if (timer.current) {
            //@ts-ignore
            clearTimeout(timer.current)
        }
        //@ts-ignore
        timer.current = setTimeout(() => {
            refreshTableScheduleApplications()
        }, timerMs)
        //@ts-ignore
        return () => clearTimeout(timer.current)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        props.currentSupplier.id,
        newStartDate,
        newEndDate,
        stateCommon.checkStores,
        statusParamsValue,
        fromParamsValue,
    ])

    useEffect(() => {
        setSpinDate(true)
        setSpinStatus(true)
        setSpinFrom(true)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateCommon.checkStores])

    useEffect(() => {
        if (props.sdApplicationIdUpdateTbl !== '') {
            setLoading(true)
            scheduleApplicationDataPerformFetch({
                parameters: {
                    supplierCode: props.currentSupplier.id,
                    userUuid: props.user.uuid,
                    sdApplicationId: props.sdApplicationIdUpdateTbl,
                },
            })
            props.setSdApplicationIdUpdateTbl('')
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        // props,
        props.currentSupplier.id,
        props.sdApplicationIdUpdateTbl,
        // scheduleApplicationDataPerformFetch,
    ])

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleApplicationDataResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification(
                'error',
                'Ошибка при обновлении данных в таблице',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
        const newData = getTableContent(checkResult.data)
        let newTableContent = [...tableContent]
        if (newData && newData.length > 0) {
            const index = tableContent.findIndex(
                (el: IScheduleTableApplication) => el.key === newData[0].key
            )
            let scrollElement, top
            if (index >= 0) {
                //@ts-ignore
                newTableContent[index] = Object.assign({}, newData[0])
                scrollElement = document
                    .getElementById('application-table')
                    ?.querySelectorAll(
                        "[data-row-key='" + newData[0].key + "']"
                    )[0]
                top = 0.5
            } else {
                newTableContent = [...newTableContent, ...newData]
                scrollElement = document.getElementById('application-table')
                top = 1
            }
            setTableContent(newTableContent)
            //@ts-ignore
            scrollIntoView(scrollElement, {
                align: {
                    top: top,
                },
            })
        }
        setLoading(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scheduleApplicationDataResponse])

    const scheduleApplicationEditData = (
        sdApplicationId: string,
        applicationNumber: number,
        comment: string
    ) => {
        dispatch(scheduleDeliveryActions.loadingUpsertApplication(true))
        // setLoading(true)
        setComment(comment)
        scheduleApplicationEditDataPerformFetch({
            parameters: { sdApplicationId: sdApplicationId },
        })
        props.setTitle('Редактирование заявки №' + applicationNumber)
        props.setVisibleModalChg(true)
    }

    const scheduleApplicationInfo = (
        sdApplicationId: string,
        applicationNumber: number,
        statusTag: any
    ) => {
        setLoadingInfoModal(true)
        setTitleInfoModal(
            <Space size={1} direction="horizontal">
                Заявка № {applicationNumber} {statusTag}
            </Space>
        )
        // setModalStatusTeg(statusTag)
        setVisibleModalInfo(true)
        scheduleApplicationInfoDataPerformFetch({
            parameters: { sdApplicationId: sdApplicationId },
        })
    }

    const getContentOldNewData = (row: IScheduleTableConditionsContentApi) => {
        const arrStores: string[] = []
        const arrCities: string[] = []
        const arrFormats: string[] = []
        row.storeList.forEach((d: IAvailableStores) => {
            arrStores.push(d.id)
            if (!arrCities.includes(d.city.id)) {
                arrCities.push(d.city.id)
            }
            if (!arrFormats.includes(d.format.id)) {
                arrFormats.push(d.format.id)
            }
        })
        let orderDays = {}
        row.deliveryDays.map(
            (
                p: IScheduleDeliveryDays //@ts-ignore
            ) => (orderDays[p.day] = p.orderDays)
        )
        return {
            formats: arrFormats,
            cities: arrCities,
            stores: arrStores,
            waresGroups: row.waresGroups.map((param) => param.id),
            producers: row.producers.map((param) => param.id),
            tempMode: row.tempMode.map((param) => param.id),
            periodicity: row.periodicity.value,
            sending: row.sending.id,
            weekendsOrder:
                row.weekendsOrder !== '' ? row.weekendsOrder.split(', ') : [],
            timeOrder:
                row.timeOrder !== '' ? moment(row.timeOrder, 'HH:mm') : null,
            itemsOrderDays: orderDays,
            dayDelivery: row.deliveryDays.map(
                (p: IScheduleDeliveryDays) => p.day
            ),
            // dateFrom:
            //     row.dateFrom && row.dateFrom !== ''
            //         ? moment(row.dateFrom)
            //         : null,
            dateFrom: row.dateFrom,
            dateTo: row.dateTo,
            temporarySchedule: row.isTemporarySchedule,
            comment: comment,
            deliveryDays: row.deliveryDays,
        } as IScheduleInitialModalContent
    }
    useEffect(() => {
        const checkResult = checkFetchResponse(
            scheduleApplicationEditDataResponse
        )
        if (checkResult.loading) return
        if (checkResult.error) {
            // setLoading(false)
            dispatch(scheduleDeliveryActions.loadingUpsertApplication(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const result = checkResult.data as IScheduleApplicationDataApi
        if (Object.keys(result.oldData).length) {
            props.setModalEdit(true)
            dispatch(
                scheduleDeliveryActions.setInitialModalValue(
                    getContentOldNewData(result.oldData)
                )
            )
        }
        props.setSdApplicationId(result.sdApplicationId)
        const newData = getContentOldNewData(result.newData)

        dispatch(scheduleDeliveryActions.setNewModalValue(newData))
        // setLoading(false)
        dispatch(scheduleDeliveryActions.loadingUpsertApplication(false))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scheduleApplicationEditDataResponse])

    const getUniqueFormatCities = (storeList: IAvailableStores[]) => {
        const arrStores: string[] = []
        const arrCities: string[] = []
        const arrObjCities: IValue[] = []
        const arrFormats: string[] = []
        const arrObjFormats: IValue[] = []
        storeList.forEach((d: IAvailableStores) => {
            arrStores.push(d.value)
            if (!arrCities.includes(d.city.value)) {
                arrCities.push(d.city.value)
                arrObjCities.push(d.city)
            }
            if (!arrFormats.includes(d.format.value)) {
                arrFormats.push(d.format.value)
                arrObjFormats.push(d.format)
            }
        })
        return {
            arrFormats: arrFormats,
            arrObjFormats: arrObjFormats,
            arrCities: arrCities,
            arrObjCities: arrObjCities,
            arrStores: arrStores,
        }
    }

    const differentData = (
        newData: any,
        oldData: any,
        isApplicationAddDelete: boolean
    ) => {
        let tag
        if (isApplicationAddDelete) {
            tag = (
                <Space direction="vertical">
                    {Array.isArray(newData) ? (
                        newData.map((params: string) => {
                            return <Tag color="red">{params}</Tag>
                        })
                    ) : (
                        <Tag color="red">{newData}</Tag>
                    )}
                </Space>
            )
        } else if (Array.isArray(newData)) {
            tag = (
                <Space direction="vertical">
                    {newData.map((params) => {
                        return params ? (
                            oldData.includes(params) ? (
                                params
                            ) : (
                                <Tag color="green">{params}</Tag>
                            )
                        ) : (
                            ''
                        )
                    })}
                    {oldData.map((params: string) => {
                        return params && !newData.includes(params) ? (
                            <Tag color="red">{params}</Tag>
                        ) : (
                            ''
                        )
                    })}
                </Space>
            )
        } else {
            tag = (
                <Fragment>
                    {newData !== oldData ? (
                        <Tag color={newData ? 'green' : 'red'}>
                            {newData ? newData : oldData}
                        </Tag>
                    ) : (
                        newData
                    )}
                </Fragment>
            )
        }
        return tag
    }

    const differentDeliveryDaysData = (
        newData: IScheduleDeliveryDays[],
        oldData: IScheduleDeliveryDays[],
        isApplicationAddDelete: boolean
    ) => {
        let t = isApplicationAddDelete ? (
            <Space direction="vertical">
                {newData.map((params: IScheduleDeliveryDays) => {
                    return (
                        <Space>
                            <Tag color="red">
                                {params.day} - {params.orderDays}
                            </Tag>
                        </Space>
                    )
                })}
            </Space>
        ) : (
            <Space direction="vertical">
                {newData.map((params: IScheduleDeliveryDays) => {
                    const old = oldData.find((i) => i.day === params.day)
                    return old ? (
                        <Space>
                            {params.day} -{' '}
                            {old.orderDays !== params.orderDays ? (
                                <Tag color="green">{params.orderDays}</Tag>
                            ) : (
                                params.orderDays
                            )}
                        </Space>
                    ) : (
                        <Space>
                            <Tag color="green">{params.day}</Tag>-
                            <Tag color="green">{params.orderDays}</Tag>
                        </Space>
                    )
                })}
                {oldData.map((params: IScheduleDeliveryDays) => {
                    const v = newData.find((i) => i.day === params.day)
                    return !v ? (
                        <Space>
                            <Tag color="red">
                                {params.day} - {params.orderDays}
                            </Tag>
                        </Space>
                    ) : (
                        ''
                    )
                })}
            </Space>
        )
        return t
    }

    const getContentInfoModal = (data: IScheduleApplicationDataApi) => {
        const tableContent: IScheduleTableApplicationInfo[] = []
        const newFormatCities = getUniqueFormatCities(data.newData.storeList)
        let oldFormatCities
        let oldDataNotEmpty = false
        const newTimeOrder =
            data.newData.timeOrder !== ''
                ? moment(data.newData.timeOrder, 'HH:mm:ss').format('HH:mm')
                : ''
        const oldTimeOrder =
            data.oldData.timeOrder !== ''
                ? moment(data.oldData.timeOrder, 'HH:mm:ss').format('HH:mm')
                : ''
        if (Object.keys(data.oldData).length) {
            oldDataNotEmpty = true
            oldFormatCities = getUniqueFormatCities(data.oldData.storeList)
            tableContent.push({
                key: 0,
                name: 'текущие данные',
                stores: (
                    <Space direction="vertical">
                        {oldFormatCities.arrStores.map((params) => params)}
                    </Space>
                ),
                formats: (
                    <Space direction="vertical">
                        {oldFormatCities.arrFormats.map((params) => params)}
                    </Space>
                ),
                cities: (
                    <Space direction="vertical">
                        {oldFormatCities.arrCities.map((params) => params)}
                    </Space>
                ),
                waresGroups: (
                    <Space direction="vertical">
                        {data.oldData.waresGroups.map((params) => params.value)}
                    </Space>
                ),
                producers: (
                    <Space direction="vertical">
                        {data.oldData.producers.map((params) => params.value)}
                    </Space>
                ),
                periodicity: (
                    <Fragment>{data.oldData.periodicity.name}</Fragment>
                ),
                weekendsOrder: (
                    <Space direction="vertical">
                        {data.oldData.weekendsOrder.split(', ').map((i) => i)}
                    </Space>
                ),
                timeOrder: <Fragment>{oldTimeOrder}</Fragment>,
                sending: <Fragment>{data.oldData.sending.value}</Fragment>,
                tempMode: (
                    <Space direction="vertical">
                        {data.oldData.tempMode.map((params) => params.value)}
                    </Space>
                ),
                deliveryDays: (
                    <Space direction="vertical">
                        {data.oldData.deliveryDays.map(
                            (i: IScheduleDeliveryDays) => (
                                <span key={i.day}>
                                    {i.day} - {i.orderDays}
                                </span>
                            )
                        )}
                    </Space>
                ),
            })
        }
        tableContent.push({
            key: 1,
            name: 'новые данные',
            stores: differentData(
                newFormatCities.arrStores,
                oldFormatCities && oldFormatCities.arrStores
                    ? oldFormatCities.arrStores
                    : [],
                data.isApplicationAddDelete
            ),
            formats: differentData(
                newFormatCities.arrFormats,
                oldFormatCities && oldFormatCities.arrFormats
                    ? oldFormatCities.arrFormats
                    : [],
                data.isApplicationAddDelete
            ),
            cities: differentData(
                newFormatCities.arrCities,
                oldFormatCities && oldFormatCities.arrCities
                    ? oldFormatCities.arrCities
                    : [],
                data.isApplicationAddDelete
            ),
            waresGroups: differentData(
                data.newData.waresGroups.map((params) => params.value),
                oldDataNotEmpty
                    ? data.oldData.waresGroups.map((params) => params.value)
                    : [],
                data.isApplicationAddDelete
            ),
            producers: differentData(
                data.newData.producers.map((params) => params.value),
                oldDataNotEmpty
                    ? data.oldData.producers.map((params) => params.value)
                    : [],
                data.isApplicationAddDelete
            ),
            periodicity: differentData(
                data.newData.periodicity.name,
                oldDataNotEmpty ? data.oldData.periodicity.name : '',
                data.isApplicationAddDelete
            ),
            weekendsOrder: differentData(
                data.newData.weekendsOrder ? data.newData.weekendsOrder.split(', ') : [],
                oldDataNotEmpty ? data.oldData.weekendsOrder.split(', ') : [],
                data.isApplicationAddDelete
            ),
            timeOrder: differentData(
                newTimeOrder,
                oldDataNotEmpty ? oldTimeOrder : '',
                data.isApplicationAddDelete
            ),
            sending: differentData(
                data.newData.sending.value,
                oldDataNotEmpty ? data.oldData.sending.value : '',
                data.isApplicationAddDelete
            ),
            tempMode: differentData(
                data.newData.tempMode.map((params) => params.value),
                oldDataNotEmpty
                    ? data.oldData.tempMode.map((params) => params.value)
                    : [],
                data.isApplicationAddDelete
            ),
            deliveryDays: differentDeliveryDaysData(
                data.newData.deliveryDays,
                oldDataNotEmpty && data.oldData.deliveryDays.length > 0
                    ? data.oldData.deliveryDays
                    : [],
                data.isApplicationAddDelete
            ),
        })

        return tableContent
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(
            scheduleApplicationInfoDataResponse
        )
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoadingInfoModal(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const result = checkResult.data as IScheduleApplicationDataApi
        setInfoModal(getContentInfoModal(result))
        setSdAuthorId(result.sdApplicationId)
        setLoadingInfoModal(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scheduleApplicationInfoDataResponse])

    const refreshTableScheduleApplications = () => {
        setSpinDate(false)
        setSpinStatus(false)
        setSpinFrom(false)
        if (
            props.user.currentSupplier.id !== '' &&
            stateCommon.checkStores.length > 0
        ) {
            setLoading(true)
            scheduleApplicationsPerformFetch({
                parameters: {
                    supplierCode: props.user.currentSupplier.id,
                    userUuid: props.user.uuid,
                    dateFrom: newStartDate.moment.format('DD.MM.YYYY'),
                    dateTo: newEndDate.moment.format('DD.MM.YYYY'),
                    stores:
                        stateCommon.checkStores.length !==
                        stateCommon.availableStores.length
                            ? stateCommon.checkStores
                                  .map((param: IValue) => param.id)
                                  .join(',')
                            : 'None',
                    status: statusParamsValue,
                    from: fromParamsValue,
                },
            })
        }
    }

    const statusClass = (code: string) => {
        switch (code) {
            case 'creation':
                return 'creation'
            case 'isUnderAccept':
                return 'isUnderAccept'
            case 'accepted':
                return 'accepted'
            case 'rejected':
                return 'rejected'
            default:
                return ''
        }
    }

    const getTableContent = (data: IScheduleTableApplicationContentApi[]) => {
        const tableContent: IScheduleTableApplication[] = []
        data.forEach((element: IScheduleTableApplicationContentApi) => {
            const obj: IScheduleTableApplication = {
                key: element.id,
                number: element.number,
                date: moment(element.date).format('DD.MM.YY'),
                status: {
                    value: element.status.value,
                    class: statusClass(element.status.id),
                    editable: element.status.editable,
                },
                author: element.author.value,
                comment: element.comment,
                statusClass: statusClass(element.status.id),
                sdApplicationId: element.id,
                needApprovalSupplier: element.needApprovalSupplier,
                commentStatus: element.commentStatus,
                authorIsSupplier: element.authorIsSupplier,
                // orderDays: element.orderDays,
            }
            tableContent.push(obj)
        })
        return tableContent
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleApplicationsResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setTableContent(getTableContent(checkResult.data))
        setLoading(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scheduleApplicationsResponse])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(initialDate.start)
            setNewEndDate(initialDate.end)
        } else {
            setNewStartDate({ moment: date[0], dateString: dateString[0] })
            setNewEndDate({ moment: date[1], dateString: dateString[1] })
        }
        setSpinDate(true)
    }

    const statusOnChange = (value: string) => {
        setStatusParamsValue(value)
        setSpinStatus(true)
    }

    const fromOnChange = (value: string) => {
        setFromParamsValue(value)
        setSpinFrom(true)
    }

    const applicationApproval = (approv: boolean) => {
        setApproval(approv)
        setVisibleModalChangeApproval(true)
    }

    const {
        response: chgApprovalScheduleApplicationResponse,
        performFetch: chgApprovalScheduleApplicationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_CHANGE_APPROVAL)

    useEffect(() => {
        const checkResult = checkFetchResponse(
            chgApprovalScheduleApplicationResponse
        )
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoadingChangeApproval(false)

            openNotification(
                'error',
                'Ошибка при изменении статуса заявки',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
        setVisibleModalChangeApproval(false)
        setVisibleModalInfo(false)
        setLoadingChangeApproval(false)
        form.resetFields()
        //инициируем обновление записи в таблице заявок
        props.setSdApplicationIdUpdateTbl(checkResult.data.id)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [chgApprovalScheduleApplicationResponse])

    const applyApproval = async () => {
        try {
            const values = await form.validateFields()
            setLoadingChangeApproval(true)
            const data: IApplicationDataChgApprovalApi = {
                sdApplicationId: sdAuthorId,
                approval: approval,
                comment: values.comment,
                userUuid: props.user.uuid,
            }

            chgApprovalScheduleApplicationPerformFetch({
                data: {
                    app: data,
                },
            })
        } catch (error: any) {
            setLoadingChangeApproval(false)
            if (error && 'message' in error)
                openNotification(
                    'error',
                    'Ошибка при изменении статуса заявки',
                    error.message
                )
        }
    }

    const {
        response: deleteScheduleApplicationResponse,
        performFetch: deleteScheduleApplicationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_DELETE)

    useEffect(() => {
        const checkResult = checkFetchResponse(
            deleteScheduleApplicationResponse
        )
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification(
                'error',
                'Ошибка при удалении заявки на изменение графика',
                checkResult.message
            )
            setLoading(false)
            return
        }
        if (checkResult.data === undefined) return

        const newTableContent = [...tableContent]
        const index = tableContent.findIndex(
            (el: IScheduleTableApplication) => el.key === checkResult.data.id
        )
        if (index >= 0) {
            newTableContent.splice(index, 1)
            setTableContent(newTableContent)
        }
        setLoading(false)
        openNotification('success', 'Готово', 'Заявка удалена!')
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [deleteScheduleApplicationResponse])

    const deleteSheduleApplication = (sdApplicationId: string) => {
        setLoading(true)
        deleteScheduleApplicationPerformFetch({
            data: {
                app: {
                    sdApplicationId: sdApplicationId,
                    userUuid: props.user.uuid,
                } as IScheduleApplicationDeleteApi,
            },
        })
    }

    return (
        <Fragment>
            <TableScheduleApplication
                tableContent={tableContent}
                loading={loading}
                newStartDate={newStartDate}
                newEndDate={newEndDate}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                appStatuses={appStatuses}
                appFrom={appFrom}
                statusParamsValue={statusParamsValue}
                statusOnChange={statusOnChange}
                fromParamsValue={fromParamsValue}
                fromOnChange={fromOnChange}
                spinDate={spinDate}
                spinStatus={spinStatus}
                spinFrom={spinFrom}
                scheduleApplicationEditData={scheduleApplicationEditData}
                scheduleApplicationInfo={scheduleApplicationInfo}
                sendSheduleApplication={props.sendSheduleApplication}
                setNeedApprovalSupplier={setNeedApprovalSupplier}
                deleteSheduleApplication={deleteSheduleApplication}
                pageSize={pageSize}
                setPageSize={setPageSize}
            />
            <ModalInfoApplicationComponent
                visible={visibleModalInfo}
                setVisible={setVisibleModalInfo}
                title={titleInfoModal}
                info={infoModal}
                loading={loadingInfoModal}
                needApprovalSupplier={needApprovalSupplier}
                applicationApproval={applicationApproval}
            />
            <ModalChangeApproval
                visible={visibleModalChangeApproval}
                setVisible={setVisibleModalChangeApproval}
                approval={approval}
                form={form}
                applyApproval={applyApproval}
                loading={loadingChangeApproval}
            />
        </Fragment>
    )
}
