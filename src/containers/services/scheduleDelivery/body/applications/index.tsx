import { useEffect, useState, useRef, Fragment } from 'react'
import {
    IAvailableShops,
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
import {TableScheduleApplication} from 'components/services/scheduleDelivery/body/applications'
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
import {ModalInfoApplicationComponent} from 'components/services/scheduleDelivery/body/applications/info'
import { Form, message, Tag } from 'antd'
import scrollIntoView from 'scroll-into-view'
import {ModalChangeApproval} from 'components/services/scheduleDelivery/body/applications/changeApproval'

export const ScheduleApplicationContainer: React.FC<IScheduleApplicationContainerProps> = (props) => {
    const [loading, setLoading] = useState(false)
    const [loadingInfoModal, setLoadingInfoModal] = useState(false)
    const [visibleModalChangeApproval, setVisibleModalChangeApproval] =
        useState(false)
    const [appStatuses, setAppStatuses] = useState([])
    const [appFrom, setAppFrom] = useState([])
    const [tableContent, setTableContent] = useState([])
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
    const [sdApplicantId, setSdApplicantId] = useState('')
    const [infoModal, setInfoModal] = useState(
        [] as IScheduleTableApplicationInfo[] | []
    )

    const [needApprovalSupplier, setNeedApprovalSupplier] = useState(false)
    const [approval, setApproval] = useState(false)
    const [loadingChangeApproval, setLoadingChangeApproval] = useState(false)
    const [form] = Form.useForm()
    // const [modalStatusTeg, setModalStatusTeg] = useState(false)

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
            parameters: [props.user.currentSupplier.id],
        })
    }, [
        scheduleApplicationsStatusPerformFetch,
        scheduleApplicationsFromPerformFetch,
        props.user.currentSupplier.id,
    ])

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
    }, [
        props.currentSupplier.id,
        newStartDate,
        newEndDate,
        props.stateSchedule.checkShops,
        statusParamsValue,
        fromParamsValue,
    ])

    useEffect(() => {
        setSpinDate(true)
        setSpinStatus(true)
        setSpinFrom(true)
    }, [props.stateSchedule.checkShops])

    useEffect(() => {
        if (props.sdApplicationIdUpdateTbl !== '') {
            setLoading(true)
            scheduleApplicationDataPerformFetch({
                parameters: [
                    props.currentSupplier.id,
                    //@ts-ignore
                    props.user.uuid,
                    props.sdApplicationIdUpdateTbl,
                ],
            })
            props.setSdApplicationIdUpdateTbl('')
        }
    }, [
        props,
        props.currentSupplier.id,
        props.sdApplicationIdUpdateTbl,
        scheduleApplicationDataPerformFetch,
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
        let newData = getTableContent(checkResult.data)
        let newTableContent = [...tableContent]
        if (newData && newData.length > 0) {
            let index = tableContent.findIndex(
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
                //@ts-ignore
                newTableContent = [...newTableContent, ...newData]
                scrollElement = document.getElementById('application-table')
                top = 1
            }
            //@ts-ignore
            setTableContent(newTableContent)
            //@ts-ignore
            scrollIntoView(scrollElement, {
                align: {
                    top: top,
                },
            })
        }
        setLoading(false)
    }, [scheduleApplicationDataResponse])

    const scheduleApplicationEditData = (
        sdApplicationId: string,
        applicationNumber: number,
        comment: string
    ) => {
        setLoading(true)
        setComment(comment)
        scheduleApplicationEditDataPerformFetch({
            parameters: [sdApplicationId],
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
            <span>
                Заявка № {applicationNumber} {statusTag}
            </span>
        )
        // setModalStatusTeg(statusTag)
        setVisibleModalInfo(true)
        scheduleApplicationInfoDataPerformFetch({
            parameters: [sdApplicationId],
        })
    }

    const getContentOldNewData = (
        row: IScheduleTableConditionsContentApi
    ) => {
        let arrShops: string[] = []
        let arrCities: string[] = []
        let arrFormats: string[] = []
        row.shopList.forEach((d: IAvailableShops) => {
            arrShops.push(d.id)
            if (!arrCities.includes(d.city.id)) {
                arrCities.push(d.city.id)
            }
            if (!arrFormats.includes(d.format.id)) {
                arrFormats.push(d.format.id)
            }
        })
        let orderDays = {};
        // row.deliveryDays = [{day: 'Пн', orderDays: 3}, {day: 'Вт', orderDays: 2}]
        row.deliveryDays.map((p: IScheduleDeliveryDays)=> (//@ts-ignore
             orderDays[p.day]= p.orderDays))
        return {
            formats: arrFormats,
            cities: arrCities,
            shops: arrShops,
            waresGroups: row.waresGroups.map((param) => param.id),
            producers: row.producers.map((param) => param.id),
            tempMode: row.tempMode.map((param) => param.id),
            periodicity: row.periodicity.value,
            sending: row.sending.id,
            weekendsOrder: row.weekendsOrder !== '' ? row.weekendsOrder.split(', ') : [],
            timeOrder: row.timeOrder !== '' ? moment(row.timeOrder, 'HH:mm') : null,
            orderDays: orderDays,
            dayDelivery: row.deliveryDays.map((p: IScheduleDeliveryDays)=> (p.day)),
            weekendsDelivery: row.weekendsDelivery !== '' ? row.weekendsDelivery.split(', ') : [],
            dateFrom:
                row.dateFrom && row.dateFrom !== ''
                    ? moment(row.dateFrom)
                    : null,
            comment: comment,
            deliveryDays: row.deliveryDays
        } as IScheduleInitialModalContent
    }
    useEffect(() => {
        const checkResult = checkFetchResponse(
            scheduleApplicationEditDataResponse
        )
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const result = checkResult.data as IScheduleApplicationDataApi
        if (Object.keys(result.oldData).length) {
            props.setInitialModalValue(getContentOldNewData(result.oldData))
        }
        props.setSdApplicationId(result.sdApplicationId)
        let newData = getContentOldNewData(result.newData)
        props.setNewModalValue(newData)

        if (newData.shops.length === 0) {
            props.setCommonModalMode(true)
        } else {
            props.setCommonModalMode(false)
        }
        setLoading(false)
    }, [scheduleApplicationEditDataResponse])

    const getUniqueFormatCities = (shopList: IAvailableShops[]) => {
        let arrShops: string[] = []
        let arrCities: string[] = []
        let arrObjCities: IValue[] = []
        let arrFormats: string[] = []
        let arrObjFormats: IValue[] = []
        shopList.forEach((d: IAvailableShops) => {
            arrShops.push(d.value)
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
            arrShops: arrShops,
        }
    }

    const differentData = (newData: any, oldData: any) => {
        let tag
        if (Array.isArray(newData)) {
            tag = (
                <Fragment>
                    {newData.map((params) => {
                        return params ? (
                            oldData.includes(params) ? (
                                <span>
                                    {params}
                                    <br />
                                </span>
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
                </Fragment>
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

    const getContentInfoModal = (data: IScheduleApplicationDataApi) => {
        let tableContent: IScheduleTableApplicationInfo[] = []
        let newFormatCities = getUniqueFormatCities(data.newData.shopList)
        let oldFormatCities
        let oldDataNotEmpty = false
        if (newFormatCities.arrShops.length === 0) {
            props.setCommonModalMode(true)
        } else {
            props.setCommonModalMode(false)
        }
        let newTimeOrder =
            data.newData.timeOrder !== ''
                ? moment(data.newData.timeOrder, 'HH:mm:ss').format('HH:mm')
                : ''
        let oldTimeOrder =
            data.oldData.timeOrder !== ''
                ? moment(data.oldData.timeOrder, 'HH:mm:ss').format('HH:mm')
                : ''
        if (Object.keys(data.oldData).length) {
            oldDataNotEmpty = true
            oldFormatCities = getUniqueFormatCities(data.oldData.shopList)
            tableContent.push({
                key: 0,
                name: 'текущие данные',
                shops: (
                    <Fragment>
                        {oldFormatCities.arrShops.map((params) => 
                            <span>
                                {params}
                                <br/>
                            </span> 
                        )}
                    </Fragment>
                    ),
                formats: (
                    <Fragment>
                        {oldFormatCities.arrFormats.map((params) => 
                            <span>
                                {params}
                                <br/>
                            </span> 
                        )}
                    </Fragment>
                    ),
                cities: (
                    <Fragment>
                        {oldFormatCities.arrCities.map((params) => 
                            <span>
                                {params}
                                <br/>
                            </span> 
                        )}
                    </Fragment>
                    ),
                waresGroups: (
                    <Fragment>
                        {data.oldData.waresGroups.map((params) => (
                            <span>
                                {params.value}
                                <br />
                            </span>
                        ))}
                    </Fragment>
                ),
                producers: (
                    <Fragment>
                        {data.oldData.producers.map((params) => (
                            <span>
                                {params.value}
                                <br />
                            </span>
                        ))}
                    </Fragment>
                ),
                periodicity: (
                    <Fragment>{data.oldData.periodicity.name}</Fragment>
                ),
                orderDays: <Fragment>
                            {data.oldData.deliveryDays.map((params) => (
                                <span>
                                    {params.orderDays}
                                    <br />
                                </span>
                            ))}
                            </Fragment>,
                weekendsOrder: (
                    <Fragment>{data.oldData.weekendsOrder}</Fragment>
                ),
                timeOrder: <Fragment>{oldTimeOrder}</Fragment>,
                sending: <Fragment>{data.oldData.sending.value}</Fragment>,
                dayDelivery: <Fragment>
                            {data.oldData.deliveryDays.map((params) => (
                                <span>
                                    {params.day}
                                    <br />
                                </span>
                            ))}
                            </Fragment>,
                weekendsDelivery: (
                    <Fragment>{data.oldData.weekendsDelivery}</Fragment>
                ),
                tempMode: (
                    <Fragment>
                        {data.oldData.tempMode.map((params) => (
                            <span>
                                {params.value}
                                <br />
                            </span>
                        ))}
                    </Fragment>
                ),
                // deliveryDays: (
                //     <Fragment>
                //         {data.oldData.deliveryDays.map((i: IScheduleDeliveryDays) => (
                //         <span key={i.day}>
                //             {i.day} - {i.orderDays} дней до заказа
                //             <br/>
                //             </span>
                //         ))}
                //     </Fragment>
                // ),
            })
        }
        tableContent.push({
            key: 1,
            name: 'новые данные',
            shops: differentData(
                newFormatCities.arrShops,
                oldFormatCities && oldFormatCities.arrShops
                    ? oldFormatCities.arrShops
                    : []
            ),
            formats: differentData(
                newFormatCities.arrFormats,
                oldFormatCities && oldFormatCities.arrFormats
                    ? oldFormatCities.arrFormats
                    : []
            ),
            cities: differentData(
                newFormatCities.arrCities,
                oldFormatCities && oldFormatCities.arrCities
                    ? oldFormatCities.arrCities
                    : []
            ),
            waresGroups: differentData(
                data.newData.waresGroups.map((params) => params.value),
                oldDataNotEmpty
                    ? data.oldData.waresGroups.map((params) => params.value)
                    : []
            ),
            producers: differentData(
                data.newData.producers.map((params) => params.value),
                oldDataNotEmpty
                    ? data.oldData.producers.map((params) => params.value)
                    : []
            ),
            periodicity: differentData(
                data.newData.periodicity.name,
                oldDataNotEmpty ? data.oldData.periodicity.name : ''
            ),
            orderDays: differentData(
                data.newData.deliveryDays.map((p: IScheduleDeliveryDays)=> (p.orderDays)),
                oldDataNotEmpty ? data.oldData.deliveryDays.map((p: IScheduleDeliveryDays)=> (p.orderDays)) : []
            ),
            weekendsOrder: differentData(
                data.newData.weekendsOrder.split(', '),
                oldDataNotEmpty ? data.oldData.weekendsOrder.split(', ') : []
            ),
            timeOrder: differentData(
                newTimeOrder,
                oldDataNotEmpty ? oldTimeOrder : ''
            ),
            sending: differentData(
                data.newData.sending.value,
                oldDataNotEmpty ? data.oldData.sending.value : ''
            ),
            dayDelivery: differentData(
                data.newData.deliveryDays.map((p: IScheduleDeliveryDays)=> (p.day)),
                oldDataNotEmpty ? data.oldData.deliveryDays.map((p: IScheduleDeliveryDays)=> (p.day)) : []
            ),
            weekendsDelivery: differentData(
                data.newData.weekendsDelivery.split(', '),
                oldDataNotEmpty ? data.oldData.weekendsDelivery.split(', ') : []
            ),
            tempMode: differentData(
                data.newData.tempMode.map((params) => params.value),
                oldDataNotEmpty
                    ? data.oldData.tempMode.map((params) => params.value)
                    : []
            ),
            // deliveryDays: differentData(
            //     data.newData.tempMode.map((params) => params.value),
            //     oldDataNotEmpty
            //         ? data.oldData.tempMode.map((params) => params.value)
            //         : []
            // ),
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
        // setNeedApprovalSupplier(result.newData.needApprovalSupplier)
        setSdApplicantId(result.sdApplicationId)
        setLoadingInfoModal(false)
    }, [scheduleApplicationInfoDataResponse])

    const refreshTableScheduleApplications = () => {
        setSpinDate(false)
        setSpinStatus(false)
        setSpinFrom(false)
        if (
            props.user.currentSupplier.id !== '' &&
            props.stateSchedule.checkShops.length > 0
        ) {
            setLoading(true)
            scheduleApplicationsPerformFetch({
                parameters: [
                    props.user.currentSupplier.id,
                    props.user.uuid,
                    newStartDate.moment.format('DD.MM.YYYY'),
                    newEndDate.moment.format('DD.MM.YYYY'),
                    props.stateSchedule.checkShops.length !== props.stateSchedule.availableShops.length ? props.stateSchedule.checkShops
                        .map((param) => param.id)
                        .join(',') : 'None',
                    statusParamsValue,
                    fromParamsValue,
                ],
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

    const getTableContent = (
        data: IScheduleTableApplicationContentApi[]
    ) => {
        let tableContent: IScheduleTableApplication[] = []
        data.forEach((element: IScheduleTableApplicationContentApi) => {
            let obj = {
                key: element.id,
                number: element.number,
                date: moment(element.date).format('DD.MM.YY'),
                status: {
                    value: element.status.value,
                    class: statusClass(element.status.id),
                    editable: element.status.editable,
                },
                applicant: element.applicant.value,
                comment: element.comment,
                statusClass: statusClass(element.status.id),
                sdApplicationId: element.id,
                needApprovalSupplier: element.needApprovalSupplier,
                commentStatus: element.commentStatus,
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

    const openCommon = () => {
        props.setCommonModalMode(true)
        props.setVisibleModalChg(true)
        props.setTitle('Добавить общий график поставки')
    }

    const openNotCommon = () => {
        props.setCommonModalMode(false)
        props.setVisibleModalChg(true)
        props.setTitle('Добавить график поставки на индивидуальных условиях')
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
            message.error(
                'Ошибка при изменении статуса заявки: ' + checkResult.message,
                4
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
    }, [chgApprovalScheduleApplicationResponse])

    const applyApproval = async () => {
        try {
            setLoadingChangeApproval(true)
            const values = await form.validateFields()
            let data: IApplicationDataChgApprovalApi = {
                sdApplicationId: sdApplicantId,
                approval: approval,
                comment: values.comment,
                userUuid: props.user.uuid,
            }

            chgApprovalScheduleApplicationPerformFetch({
                parameters: [],
                data: {
                    app: data,
                },
            })
        } catch (error: any) {
            setLoadingChangeApproval(false)
            if (error && 'message' in error)
                message.error(
                    'Ошибка при изменении статуса заявки: ' + error.message,
                    4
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
            message.error(
                'Ошибка при удалении заявки на изменение графика: ' +
                    checkResult.message,
                4
            )
            setLoading(false)
            return
        }
        if (checkResult.data === undefined) return

        let newTableContent = [...tableContent]
        let index = tableContent.findIndex(
            (el: IScheduleTableApplication) => el.key === checkResult.data.id
        )
        if (index >= 0) {
            newTableContent.splice(index, 1)
            //@ts-ignore
            setTableContent(newTableContent)
        }
        setLoading(false)
        message.success('Заявка удалена!', 4)
    }, [deleteScheduleApplicationResponse])

    const deleteSheduleApplication = (sdApplicationId: string) => {
        setLoading(true)
        deleteScheduleApplicationPerformFetch({
            parameters: [],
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
                getColumnSearchProps={props.getColumnSearchProps}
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
                openCommon={openCommon}
                openNotCommon={openNotCommon}
                scheduleApplicationEditData={scheduleApplicationEditData}
                scheduleApplicationInfo={scheduleApplicationInfo}
                sendSheduleApplication={props.sendSheduleApplication}
                setNeedApprovalSupplier={setNeedApprovalSupplier}
                deleteSheduleApplication={deleteSheduleApplication}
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
