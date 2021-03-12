import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import PenaltyRegistryForm from 'components/undersupply/penaltyRegistry'
import api from 'modules/api'
import {
    UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER,
    UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE,
    UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS,
} from 'modules/endpoints'
import {
    PenaltyRegistrySupplierTableContentType,
    PenaltyRegistrySupplierTableContentApiType,
    TypePaymentOptions,
    SegmentsType,
    TypeFormInitialValues,
} from 'types'
import { uuidv4 } from 'modules/undersupply'
import { Form, message } from 'antd'
import { commonActions, servicesActions } from 'redux/actions'
import moment from 'moment'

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

function PenaltyRegistryContainer(props: any) {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.current_supplier
    )
    const penaltyRegistryVisible = useSelector(
        (state: IRootState) => state.services.penaltyRegistryVisible
    )
    const segments = useSelector((state: IRootState) => state.common.segments)
    const [tableContent, setTableContent] = useState(
        [] as PenaltyRegistrySupplierTableContentType[]
    )
    const [formInitialValues, setFormInitialValues] = useState(
        [] as TypeFormInitialValues[]
    )
    const [paymentOptions, setPaymentOptions] = useState(
        [] as TypePaymentOptions[]
    )
    const [period, setPeriod] = useState(defaultPeriod)
    const [loading, setLoading] = useState(false)
    const [searchText, setSearchText] = useState('')
    const [searchedColumn, setSearchedColumn] = useState('')
    const [form] = Form.useForm()

    useEffect(() => {
        setPenaltyRegistry()
    }, [
        currentSupplier.id,
        period.startDate.dateString,
        period.endDate.dateString,
    ])

    useEffect(() => {
        // TODO: перенести получение (помещение в редакс) сегментов во что-нибудь "общее"
        dispatch(commonActions.getSegments())
        getPaymentOptions().then((result) => setPaymentOptions(result))
    }, [])

    const isEditing = (record: PenaltyRegistrySupplierTableContentType) =>
        record.managerSolution === 'На рассмотрении'

    function setPenaltyRegistry() {
        if (currentSupplier.id !== '') {
            setLoading(true)
            getPenaltyRegistry().then((result) => {
                setTableContent(result)
                fillFormInitialValues(result)
                setLoading(false)
            })
        } else {
            setTableContent([])
        }
    }

    function fillFormInitialValues(result: any) {
        let newFormInitialValues: TypeFormInitialValues[] = []
        if (result.length > 0) {
            result.forEach(
                (element: PenaltyRegistrySupplierTableContentType) => {
                    newFormInitialValues.push({
                        key: element.key,
                        value: element.supplierSolution,
                    })
                }
            )
        }
        setFormInitialValues(newFormInitialValues)
    }

    async function getPaymentOptions() {
        let result: TypePaymentOptions[] = []
        await api
            .fetch(UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS)
            .then((resp) => {
                if (resp.resultCode === 0) {
                    resp.data.forEach((element: TypePaymentOptions) => {
                        result.push({
                            id: element.id,
                            value: element.value,
                        })
                    })
                } else {
                    message.error(resp.messages.toString())
                }
                return result
            })
            .catch((e) => {
                message.error(e)
            })
        return result
    }

    async function getPenaltyRegistry() {
        let result: PenaltyRegistrySupplierTableContentType[] = []
        await api
            .fetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER, [
                currentSupplier.id,
                period.startDate.dateString,
                period.endDate.dateString,
            ])
            .then((resp) => {
                if (resp.resultCode === 0) {
                    resp.data.forEach(
                        (
                            element: PenaltyRegistrySupplierTableContentApiType
                        ) => {
                            result.push({
                                key: uuidv4(),
                                date: element.date.value,
                                segment: element.segment.value,
                                serviceLevel: element.pureServiceLevel.value,
                                quantity: element.undersupplyQuantity.value,
                                sum: element.undersupplySum.value,
                                penaltyPercentage:
                                    element.penaltyPercentage.value,
                                penaltySum: element.undersupplySum.value,
                                managerSolution: element.managerSolution.value,
                                amountToPay: element.amountToPay.value,
                                comment: element.comment.value,
                                supplierSolution:
                                    element.supplierSolution.value,
                            })
                        }
                    )
                } else {
                    message.error(resp.messages.toString())
                }
                return result
            })
            .catch((e) => {
                message.error(e)
            })
        return result
    }

    const handleSearch = (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => {
        confirm()
        setSearchText(selectedKeys[0])
        setSearchedColumn(dataIndex)
    }

    const handleReset = (clearFilters: () => void) => {
        clearFilters()
        setSearchText('')
    }

    const supplierSolutionOnChangeHandler = (
        value: string,
        record: PenaltyRegistrySupplierTableContentType
    ) => {
        if (value !== record.supplierSolution) {
            const segment: SegmentsType | undefined = segments.find(
                (el: SegmentsType) => el.value === record.segment
            )
            if (segment === undefined) return

            let requestData: any = []
            requestData.push({
                supplier: currentSupplier.id,
                date: record.date,
                segment: segment.id,
                supplierSolution: value,
            })

            changeSupplierSolution(requestData).then((success) => {
                if (success) saveSupplierSolution(record.key, value)
            })
        }
    }

    async function changeSupplierSolution(requestData: any) {
        let success = true
        await api
            .fetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE, [], requestData)
            .then((resp) => {
                if (resp.resultCode === 1) {
                    success = false
                    message.error(resp.messages.toString())
                }
            })
            .catch((e) => {
                success = false
                message.error(e)
            })
        return success
    }

    const saveSupplierSolution = async (key: React.Key, value: string) => {
        try {
            const newData = [...tableContent]
            const index = newData.findIndex((item) => key === item.key)
            if (index > -1) {
                const item = newData[index]
                item.supplierSolution = value
                newData.splice(index, 1, item)
                setTableContent(newData)
            }
        } catch (e) {
            message.error(e)
        }
    }

    function onCloseHandler() {
        dispatch(servicesActions.setPenaltyRegistryVisible(false))
    }

    return (
        <PenaltyRegistryForm
            tableContent={tableContent}
            handleSearch={handleSearch}
            handleReset={handleReset}
            form={form}
            isEditing={isEditing}
            supplierSolutionOnChangeHandler={supplierSolutionOnChangeHandler}
            formInitialValues={formInitialValues}
            penaltyRegistryVisible={penaltyRegistryVisible}
            onCloseHandler={onCloseHandler}
            paymentOptions={paymentOptions}
            period={period}
            setPeriod={setPeriod}
            loading={loading}
        />
    )
}

export default PenaltyRegistryContainer
