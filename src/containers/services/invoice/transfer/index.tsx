/* eslint-disable */

import { invoiceApi } from "api/invoice/api"
import { IRegisterItemsData } from "api/invoice/types"
import { TransferComponent } from "components/services/invoice/transfer"
import { openNotification } from "modules/common"
import React, { useCallback } from "react"
import { useSelector } from "react-redux"
import { invoicesActions } from "redux/actions/invoices"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { ITransferContainerProps } from "types"

export const TransferContainer: React.FC<ITransferContainerProps> = (props) => {
    const dispatch = useAppDispatch()
    const stateInvoices = useSelector((state: IRootState) => state.invoices)

    const [addNewRegisterData] =
        invoiceApi.endpoints.addNewRegisterData.useMutation()

    const addInvoicesRowsRegister = useCallback(async () => {
        if (stateInvoices.selectedRowInvoicesForNewRegisterData.length === 0) {
            openNotification(
                "error",
                "Ошибка",
                "Не выбраны приходные накладные для добавление в реестр"
            )
            return
        }

        dispatch(invoicesActions.loadingRegister(true))
        try {
            await addNewRegisterData({
                registerId: stateInvoices.selectedRowRegistersKey
                    ? stateInvoices.selectedRowRegistersKey
                    : "new",
                // invoicesId: record.id,
                body: {
                    invoices:
                        stateInvoices.selectedRowInvoicesForNewRegisterData.map(
                            (i: IRegisterItemsData) => i.invoiceId
                        ),
                },
                // invoicesId: stateInvoices.selectedRowInvoicesForNewRegisterData
                //   .map((i: IRegisterItemsData) => i.invoiceId)
                //   .join(","),
                newData: stateInvoices.selectedRowInvoicesForNewRegisterData,
            }).unwrap()
        } finally {
            dispatch(invoicesActions.loadingRegister(false))
        }
    }, [
        addNewRegisterData,
        dispatch,
        stateInvoices.selectedRowInvoicesForNewRegisterData,
        stateInvoices.selectedRowRegistersKey,
    ])

    return (
        <>
            {(stateInvoices.createRegister || stateInvoices.editRegister) && (
                <TransferComponent
                    addInvoicesRowsRegister={addInvoicesRowsRegister}
                    checkAllRow={props.checkAllRow}
                />
            )}
        </>
    )
}
