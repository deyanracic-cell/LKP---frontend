import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import PenaltyRegistryForm from 'components/undersupply/penaltyRegistry'
import api from 'modules/api'
import { UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER } from 'modules/endpoints'
import {
    PenaltyRegistrySupplierTableContentType,
    PenaltyRegistrySupplierTableContentApiType,
} from 'types'
import { uuidv4 } from 'modules/undersupply'
import { Form, message } from 'antd'
import { servicesActions } from 'redux/actions'

type TypeFormInitialValues = {
    key: string
    value: string
}[]

function PenaltyRegistryContainer(props: any) {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.current_supplier
    )
    const penaltyRegistryVisible = useSelector(
        (state: IRootState) => state.services.penaltyRegistryVisible
    )
    const [tableContent, setTableContent] = useState(
        [] as PenaltyRegistrySupplierTableContentType[]
    )
    const [formInitialValues, setFormInitialValues] = useState(
        [] as TypeFormInitialValues
    )
    const [searchText, setSearchText] = useState('')
    const [searchedColumn, setSearchedColumn] = useState('')
    const [form] = Form.useForm()

    useEffect(() => {
        setPenaltyRegistry()
    }, [currentSupplier.id])

    const isEditing = (record: PenaltyRegistrySupplierTableContentType) =>
        record.managerSolution === 'На рассмотрении'

    function setPenaltyRegistry() {
        if (currentSupplier.id !== '') {
            getPenaltyRegistry().then((result) => setTableContent(result))
        } else {
            setTableContent([])
        }
        fillFormInitialValues()
    }

    function fillFormInitialValues() {
        let newFormInitialValues: TypeFormInitialValues = []
        if (tableContent.length > 0) {
            tableContent.forEach(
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

    async function getPenaltyRegistry() {
        let result: PenaltyRegistrySupplierTableContentType[] = []
        await api
            .fetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER, [
                currentSupplier.id,
                '01.01.2021',
                '01.01.2022',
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
            saveSupplierSolution(record.key, value)
        }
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
        } catch (errInfo) {
            console.log('Validate Failed:', errInfo)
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
        />
    )
}

export default PenaltyRegistryContainer
