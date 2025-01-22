/* eslint-disable */

import { Register } from "components/services/invoice/register"
import React, { useEffect, useCallback, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { invoicesActions } from "redux/actions/invoices"
import scrollIntoView from "scroll-into-view"
import { getScrollPaginationTable } from "modules/utils"
import { IRegistersTable } from "api/invoice/types"
import { invoiceApi } from "api/invoice/api"
import { useAppDispatch } from "redux/store"
import dayjs from "dayjs"
import { DateFormat } from "types"

export const RegisterContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const [scroll, setScroll] = useState(undefined as number | undefined)

    const {
        data: registers,
        isFetching: loadingRegisters,
        refetch: registersPerformFetch,
    } = invoiceApi.endpoints.getRegisters.useQuery({
        supplierId: currentSupplier.id,
        dateFrom: dayjs(
            stateInvoices.periodRegisters.startDate,
            DateFormat.toStringDD
        ).format(DateFormat.toStringYYY),
        dateTo: dayjs(
            stateInvoices.periodRegisters.endDate,
            DateFormat.toStringDD
        ).format(DateFormat.toStringYYY),
    })

    useEffect(() => {
        if (stateInvoices.reLoadRegisters) {
            registersPerformFetch()
            dispatch(invoicesActions.reLoadRegisters(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateInvoices.reLoadRegisters])

    useEffect(() => {
        if (registers) {
            setScroll(
                getScrollPaginationTable("col-registers", "register-list")
                    .scroll
            )
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [registers])

    useEffect(() => {
        const scrollElement = document
            .getElementById("register-list")
            ?.querySelectorAll(
                "[data-row-key='" + stateInvoices.selectedRowRegistersKey + "']"
            )[0]
        //@ts-ignore
        scrollIntoView(scrollElement, {
            align: {
                top: 0.5,
            },
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateInvoices.selectedRowRegistersKey])

    const rowOnClick = useCallback(
        (record: IRegistersTable, rowIndex: number) => {
            dispatch(invoicesActions.setSelectedRowKeyRegisters(record.key))
            dispatch(invoicesActions.createRegister(false))
            dispatch(invoicesActions.showInvoiceData(false))
            dispatch(invoicesActions.showRegisterData(true))
        },
        [dispatch]
    )

    const createRegister = useCallback(() => {
        dispatch(invoicesActions.showInvoiceData(false))
        dispatch(invoicesActions.loadNewRegisterData([]))
        dispatch(invoicesActions.createRegister(true))
        dispatch(invoicesActions.showRegisterData(true))
    }, [dispatch])

    const chgCollapse = useCallback(() => {
        dispatch(
            invoicesActions.setCollapseRegisters(
                !stateInvoices.collapseRegisters
            )
        )
    }, [dispatch, stateInvoices.collapseRegisters])

    return (
        <Register
            registers={registers ? registers.tableContent : []}
            loading={loadingRegisters}
            rowOnClick={rowOnClick}
            selectedRowKey={stateInvoices.selectedRowRegistersKey}
            createRegister={createRegister}
            chgCollapse={chgCollapse}
            scroll={scroll}
            refreshTbls={registersPerformFetch}
            statusFilter={registers ? registers.filter.status : []}
        />
    )
}
