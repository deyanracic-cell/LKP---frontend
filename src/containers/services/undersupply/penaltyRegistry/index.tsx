import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { PenaltyRegistryForm } from 'components/services/undersupply/penaltyRegistry'
import {
    UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER,
    UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE,
    UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS,
    UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM,
    UNDERSUPPLY_PENALTY_ATTACHMENTS_DOWNLOAD,
} from 'modules/endpoints'
import {
    PenaltyRegistrySupplierTableContentType,
    PenaltyRegistrySupplierTableContentApiType,
    TypePaymentOptions,
    IValue,
    IPenaltyRegistryAttachmentsDownloadApi,
} from 'types'
import { uuidv4 } from 'modules/undersupply'
import { Form } from 'antd'
import { commonActions, servicesActions } from 'redux/actions'
import moment from 'moment'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import { PageHeaderPenaltyRegistryContainer } from '../pageHeaderPenaltyRegistry'
import { ParametersPenaltyRegistryContainer } from '../parametersPenaltyRegistry'
import { getScrollPaginationTable } from 'modules/utils'
import { base64ToBlob, excelMimeTypes } from 'containers/main/excel'

const defaultPeriod = () => {
    const startYear = moment().startOf('year')
    const endYear = moment().endOf('year')

    return {
        startDate: {
            moment: startYear,
            dateString: startYear.format('DD.MM.YYYY'),
        },
        endDate: {
            moment: endYear,
            dateString: endYear.format('DD.MM.YYYY'),
        },
    }
}

const getSupplierSolutions = () => {
    return {
        offsetting: 'Взаиморасчет',
        payInvoice: 'Оплатить счет',
        promoDiscount: 'Скидка на промо',
    }
}

export const PenaltyRegistryContainer: React.FC<any> = (props) => {
    const dispatch = useDispatch()
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.penaltyregistry
    )
    const user = useSelector((state: IRootState) => state.user)
    const penaltyRegistryVisible = useSelector(
        (state: IRootState) => state.services.penaltyRegistryVisible
    )
    const segments = useSelector((state: IRootState) => state.common.segments)
    const [tableContent, setTableContent] = useState(
        [] as PenaltyRegistrySupplierTableContentType[]
    )
    const [paymentOptions, setPaymentOptions] = useState(
        [] as TypePaymentOptions[]
    )
    const [parametersVisible, setParametersVisible] = useState(false)
    const [period, setPeriod] = useState(defaultPeriod)
    const [loading, setLoading] = useState(false)
    const [changeProps, setChangeProps] = useState({
        recordKey: '',
        value: '',
    } as {
        recordKey: React.Key
        value?: string
    })
    const [pageSize, setPageSize] = useState(10)

    const {
        response: penaltyRegistryResponse,
        performFetch: penaltyRegistryPerformFetch,
    } = useFetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER)
    const {
        response: paymentOptionsResponse,
        performFetch: paymentOptionsPerformFetch,
    } = useFetch(UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS)
    const {
        response: penaltyRegistrySaveResponse,
        performFetch: penaltyRegistrySavePerformFetch,
    } = useFetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE)
    const {
        response: penaltyRegistryConfirmResponse,
        performFetch: penaltyRegistryConfirmPerformFetch,
    } = useFetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM)
    const {
        response: penaltyRegistryDownloadResponse,
        performFetch: penaltyRegistryDownloadPerformFetch,
    } = useFetch(UNDERSUPPLY_PENALTY_ATTACHMENTS_DOWNLOAD)

    const [form] = Form.useForm()

    useEffect(() => {
        getPenaltyRegistry()
    }, [user.currentSupplier.id, period])

    useEffect(() => {
        // TODO: перенести получение (помещение в редакс) сегментов во что-нибудь "общее"
        dispatch(commonActions.getSegments())
        paymentOptionsPerformFetch()
    }, [])

    useEffect(() => {
        let pagePagination = getScrollPaginationTable(
            'a-content',
            'penalty-table'
        ).pagination
        if (pagePagination) {
            setPageSize(pagePagination)
        }
    }, [tableContent])

    useEffect(() => {
        const checkResult = checkFetchResponse(penaltyRegistryResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        setPenaltyRegistry(checkResult.data)
        setLoading(false)
    }, [penaltyRegistryResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(paymentOptionsResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        setPaymentOptions(checkResult.data)
    }, [paymentOptionsResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(penaltyRegistrySaveResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const newData = [...tableContent]
        const index = newData.findIndex(
            (item) => changeProps.recordKey === item.key
        )
        if (index > -1 && changeProps.value !== undefined) {
            const item = newData[index]
            item.supplierSolution = changeProps.value
            newData.splice(index, 1, item)
            setTableContent(newData)
        }
    }, [penaltyRegistrySaveResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(penaltyRegistryConfirmResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const newData = [...tableContent]
        const index = newData.findIndex(
            (item) => changeProps.recordKey === item.key
        )
        if (index > -1) {
            const supplierSolutions = getSupplierSolutions()
            const item = newData[index]
            item.isAvailable = false
            // @ts-ignore
            item.supplierSolution = supplierSolutions[item.supplierSolution]
            newData.splice(index, 1, item)
            setTableContent(newData)
        }
    }, [penaltyRegistryConfirmResponse])

    // TODO: разрешено редактировать только со статусом "Выставлен штраф"!
    const isEditing = (record: PenaltyRegistrySupplierTableContentType) =>
        record.isAvailable

    function getPenaltyRegistry() {
        if (user.currentSupplier.id !== '') {
            setLoading(true)
            penaltyRegistryPerformFetch({
                parameters: {
                    supplierCode: user.currentSupplier.id,
                    periodStart: period.startDate.dateString,
                    periodEnd: period.endDate.dateString,
                },
            })
        } else {
            setTableContent([])
        }
    }

    function fillFormInitialValues(
        result: PenaltyRegistrySupplierTableContentType[]
    ) {
        let formInitialValues: any = {}
        if (result.length > 0) {
            result.forEach(
                (element: PenaltyRegistrySupplierTableContentType) => {
                    if (element.supplierSolution !== '')
                        formInitialValues[element.key] =
                            element.supplierSolution
                }
            )
        }
        form.setFieldsValue(formInitialValues)
    }

    const setPenaltyRegistry = (
        data: PenaltyRegistrySupplierTableContentApiType[] | undefined
    ) => {
        let result: PenaltyRegistrySupplierTableContentType[] = []
        if (data === undefined) return
        data.forEach((element: PenaltyRegistrySupplierTableContentApiType) => {
            result.push({
                key: uuidv4(),
                date: element.date,
                segment: element.segment.value,
                segmentId: element.segment.id,
                serviceLevel: element.pureServiceLevel,
                quantity: element.undersupplyQuantity,
                sum: element.undersupplySum,
                penaltyPercentage: element.penaltyPercentage,
                penaltySum: element.penaltyAmount,
                managerSolution: element.managerSolution.value,
                amountToPay: element.amountToPay,
                comment: element.comment,
                supplierSolution: element.supplierSolution.value,
                isAvailable: element.isAvailable,
                attachments: element.attachments
            })
        })
        setTableContent(result)
        fillFormInitialValues(result)
    }

    const handleSearch = (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => {
        confirm()
        // setSearchText(selectedKeys[0])
        // setSearchedColumn(dataIndex)
    }

    const handleReset = (clearFilters: () => void) => {
        clearFilters()
        // setSearchText('')
    }

    const supplierSolutionOnChangeHandler = (
        value: string,
        record: PenaltyRegistrySupplierTableContentType
    ) => {
        if (value !== record.supplierSolution) {
            const segment: IValue | undefined = segments.find(
                (el: IValue) => el.value === record.segment
            )
            if (segment === undefined) return

            let requestData: any = []
            requestData.push({
                supplier: user.currentSupplier.id,
                date: record.date,
                segment: segment.id,
                supplierSolution: value,
            })
            setChangeProps({ recordKey: record.key, value: value })
            penaltyRegistrySavePerformFetch({ data: requestData })
        }
    }

    const supplierSolutionOnClear = (
        record: PenaltyRegistrySupplierTableContentType
    ) => {
        const newData = [...tableContent]
        const index = newData.findIndex((item) => record.key === item.key)
        if (index > -1) {
            const item = newData[index]
            item.supplierSolution = ''
            newData.splice(index, 1, item)
            setTableContent(newData)
        }
    }

    const onCloseHandler = () => {
        dispatch(servicesActions.setPenaltyRegistryVisible(false))
    }

    function onConfirmHandler(
        e: React.MouseEvent<HTMLElement> | undefined,
        record: PenaltyRegistrySupplierTableContentType
    ) {
        const segment: IValue | undefined = segments.find(
            (el: IValue) => el.value === record.segment
        )
        if (segment === undefined) return

        let requestData: any = []
        requestData.push({
            supplierCode: user.currentSupplier.id,
            date: record.date,
            segmentCode: segment.id,
        })
        setChangeProps({ recordKey: record.key })
        penaltyRegistryConfirmPerformFetch({ data: requestData })
    }

    const downloadFile = (fileName: string, extension: string,  base64: string) => {
        const blob = base64ToBlob(base64, '')
        const blobUrl = URL.createObjectURL(blob)
        const link: any = document.getElementById('downloadFile')
        if (link === null) return
        link.href = blobUrl
        link.download = `${fileName}_${props.currentSupplier.value}.${extension}`
        link.click()
        URL.revokeObjectURL(blobUrl)
    }


    const downloadFileClick = (segment: string, date:string) => {
        setLoading(true)
        penaltyRegistryDownloadPerformFetch({
            parameters: {
                supplierCode: user.currentSupplier.id,
                date: date,
                segmentCode: segment,
            },
        })
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(penaltyRegistryDownloadResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const data = checkResult.data as IPenaltyRegistryAttachmentsDownloadApi[]
        data.map((i: IPenaltyRegistryAttachmentsDownloadApi)=>downloadFile(i.name, i.extension, i.base64))
        setLoading(false)
    }, [penaltyRegistryDownloadResponse])

    return (
        <div className="div-table" style={{ height: 'var(--LAYOUT_HEIGHT)' }}>
            <PageHeaderPenaltyRegistryContainer
                setParametersVisible={setParametersVisible}
                refreshTableContent={getPenaltyRegistry}
                user={user}
                instruction={instruction}
            />
            <ParametersPenaltyRegistryContainer
                parametersVisible={parametersVisible}
                setParametersVisible={setParametersVisible}
                period={period}
                setPeriod={setPeriod}
            />
            <PenaltyRegistryForm
                tableContent={tableContent}
                handleSearch={handleSearch}
                handleReset={handleReset}
                form={form}
                isEditing={isEditing}
                supplierSolutionOnChangeHandler={
                    supplierSolutionOnChangeHandler
                }
                supplierSolutionOnClear={supplierSolutionOnClear}
                penaltyRegistryVisible={penaltyRegistryVisible}
                onCloseHandler={onCloseHandler}
                onConfirmHandler={onConfirmHandler}
                paymentOptions={paymentOptions}
                period={period}
                setPeriod={setPeriod}
                loading={loading}
                pageSize={pageSize}
                setPageSize={setPageSize}
                downloadFileClick={downloadFileClick}
            />
        </div>
    )
}
