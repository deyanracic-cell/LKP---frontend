import React, { useState, useEffect } from 'react'
import 'antd/dist/antd.css'
import {
    UndersupplyTableContentType,
    TableSupplierContainerPropsType,
} from 'types'
import TableSupplierForm from 'components/undersupply/supplier/tableSupplier'

// @ts-ignore
// import Highlighter from 'react-highlight-words'

function TableSupplierContainer(props: TableSupplierContainerPropsType) {
    const [actionComposition, setActionComposition] = useState([] as string[])
    const [searchText, setSearchText] = useState('')
    const [searchedColumn, setSearchedColumn] = useState('')

    useEffect(() => {
        if (props.status.id === 'arrivalExpected') {
            setActionComposition([])
        } else if (props.status.id === 'investigation') {
            setActionComposition(['accept', 'reject'])
        } else {
            setActionComposition(['accept', 'reject', 'investigation'])
        }
    }, [props.tableContent]) // props.status.id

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

    const handleActionOnClick = (
        row: UndersupplyTableContentType,
        type: string
    ) => {
        props.setBatchParameters(
            row.orderNumber,
            row.orderDate,
            row.code,
            props.status.id,
            row.receiptDatePlan,
            '01.01.0001',
            '01.01.0001'
        )
        props.setActionType(type)
        props.setActionVisible(true)
        props.setRowProps(row)
    }

    return (
        <TableSupplierForm
            tableContent={props.tableContent}
            actionComposition={actionComposition}
            handleSearch={handleSearch}
            handleReset={handleReset}
            handleActionOnClick={handleActionOnClick}
        />
    )
}

export default TableSupplierContainer
