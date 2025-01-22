/* eslint-disable */

import React, { useCallback, useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { RegisterData } from "components/services/invoice/registerData"
import { invoicesActions } from "redux/actions/invoices"
import { openNotification } from "modules/common"
import { printRegisterData } from "modules/print/register"
import scrollIntoView from "scroll-into-view"
import { invoiceApi } from "api/invoice/api"
import { IRegisterItemsData } from "api/invoice/types"
import { useAppDispatch } from "redux/store"
import { DateFormat } from "types"
import dayjs from "dayjs"

export const RegisterDataContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [data, setData] = useState(
        undefined as IRegisterItemsData[] | undefined
    )
    const [needPrintAfterSave, setNeedPrintAfterSave] = useState(false)
    const dispatch = useAppDispatch()
    const {
        data: registerData,
        isFetching: loadingRegister,
        refetch: updateRegisterData,
    } = invoiceApi.endpoints.getRegister.useQuery(
        stateInvoices.selectedRowRegistersKey,
        {
            skip:
                !stateInvoices.showRegisterData || stateInvoices.createRegister,
        }
    )

    const [saveRegisterPerformFetch] =
        invoiceApi.endpoints.saveRegister.useMutation()

    const [saveChgRegisterPerformFetch] =
        invoiceApi.endpoints.changeRegister.useMutation()

    useEffect(() => {
        if (stateInvoices.createRegister || stateInvoices.editRegister) {
            setData(
                stateInvoices.newRegisterData.length > 0
                    ? stateInvoices.newRegisterData
                    : undefined
            )
        } else {
            setData(registerData ? registerData.items : undefined)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        stateInvoices.createRegister,
        stateInvoices.editRegister,
        stateInvoices.newRegisterData,
        registerData,
    ])

    useEffect(() => {
        if (registerData) {
            dispatch(invoicesActions.editRegister(registerData.editable))
            if (registerData.editable) {
                //если реестр можно редактировать, то загружаем в стейт для редактирования
                dispatch(
                    invoicesActions.loadNewRegisterData(registerData.items)
                )
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [registerData])

    useEffect(() => {
        const scrollElement = document
            .getElementById("register-data")
            ?.querySelectorAll(
                "[data-row-key='" +
                    stateInvoices.selectedRowRegisterItemsKey +
                    "']"
            )[0]
        //@ts-ignore
        scrollIntoView(scrollElement, {
            align: {
                top: 0.5,
            },
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, stateInvoices.selectedRowRegisterItemsKey])

    const rowDelClick = useCallback(
        (record: IRegisterItemsData) => {
            dispatch(invoicesActions.delNewRegisterData(record))
        },
        [dispatch]
    )

    const cancelRegisterClick = useCallback(() => {
        dispatch(invoicesActions.loadNewRegisterData([]))
    }, [dispatch])

    const cancelChgRegisterClick = useCallback(() => {
        updateRegisterData()
    }, [updateRegisterData])

    const closeRegisterData = useCallback(() => {
        dispatch(invoicesActions.showInvoiceData(true))
        dispatch(invoicesActions.showRegisterData(false))
    }, [dispatch])

    const printStateRegisterDataClick = () => {
        if (!registerData) {
            openNotification("error", "Ошибка", "Нет данных для печати!")
            return
        }
        printRegisterData(
            registerData.items,
            registerData.number,
            registerData.date
        )
    }

    const sendNewRegisterClick = async () => {
        try {
            if (stateInvoices.newRegisterData.length === 0) {
                openNotification("error", "Ошибка", "Список документов пуст!")
                return
            }
            dispatch(invoicesActions.loadingCommon(true))

            const response = await saveRegisterPerformFetch({
                supplierId: currentSupplier.id,
                items: stateInvoices.newRegisterData.map(
                    (i: IRegisterItemsData) => ({
                        invoiceId: i.invoiceId,
                    })
                ),
            }).unwrap()

            dispatch(
                invoiceApi.util.updateQueryData(
                    "getRegisters",
                    {
                        supplierId: currentSupplier.id,
                        dateFrom: dayjs(
                            stateInvoices.periodRegisters.startDate,
                            DateFormat.toStringDD
                        ).format(DateFormat.toStringYYY),
                        dateTo: dayjs(
                            stateInvoices.periodRegisters.endDate,
                            DateFormat.toStringDD
                        ).format(DateFormat.toStringYYY),
                    },
                    (draft) => {
                        // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
                        draft.tableContent.push(response)
                    }
                )
            )
            dispatch(invoicesActions.createRegister(false))
            dispatch(invoicesActions.setSelectedRowKeyRegisters(response.key))

            if (needPrintAfterSave && registerData) {
                printRegisterData(
                    registerData.items,
                    registerData.number,
                    registerData.date
                )
            }
            openNotification("success", "Готово", "Данные реестра сохранены!")
        } finally {
            dispatch(invoicesActions.loadingCommon(false))
        }
    }

    const sendChgRegisterClick = async () => {
        try {
            if (stateInvoices.newRegisterData.length === 0 || !registerData) {
                openNotification("error", "Ошибка", "Список документов пуст!")
                return
            }
            dispatch(invoicesActions.loadingCommon(true))

            const response = await saveChgRegisterPerformFetch({
                id: registerData.id,
                body: {
                    items: stateInvoices.newRegisterData.map(
                        (i: IRegisterItemsData) => ({
                            invoiceId: i.invoiceId,
                        })
                    ),
                },
            }).unwrap()
            dispatch(invoicesActions.editRegister(response.editable))

            dispatch(
                invoiceApi.util.updateQueryData(
                    "getRegisters",
                    {
                        supplierId: currentSupplier.id,
                        dateFrom: dayjs(
                            stateInvoices.periodRegisters.startDate,
                            DateFormat.toStringDD
                        ).format(DateFormat.toStringYYY),
                        dateTo: dayjs(
                            stateInvoices.periodRegisters.endDate,
                            DateFormat.toStringDD
                        ).format(DateFormat.toStringYYY),
                    },
                    (draft) => {
                        // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
                        const index = draft.tableContent.findIndex(
                            (register) => register.id === response.id
                        )
                        if (index > -1) {
                            draft.tableContent[index] = Object.assign(
                                {},
                                response
                            )
                        }
                    }
                )
            )
            openNotification("success", "Готово", "Данные реестра сохранены!")
        } finally {
            dispatch(invoicesActions.loadingCommon(false))
        }
    }

    const showInvoiceInfo = useCallback(
        (record: IRegisterItemsData) => {
            dispatch(
                invoicesActions.setSelectedRowKeyInvoices(record.invoiceId)
            )
            dispatch(invoicesActions.showModalInvoiceData(true))
        },
        [dispatch]
    )

    return (
        <>
            {stateInvoices.showRegisterData && (
                <RegisterData
                    createRegister={stateInvoices.createRegister}
                    editRegister={stateInvoices.editRegister}
                    loading={loadingRegister}
                    data={data}
                    rowDelClick={rowDelClick}
                    cancelRegisterClick={cancelRegisterClick}
                    sendNewRegisterClick={sendNewRegisterClick}
                    printStateRegisterDataClick={printStateRegisterDataClick}
                    setNeedPrintAfterSave={setNeedPrintAfterSave}
                    cancelChgRegisterClick={cancelChgRegisterClick}
                    sendChgRegisterClick={sendChgRegisterClick}
                    closeRegisterData={closeRegisterData}
                    showInvoiceInfo={showInvoiceInfo}
                />
            )}
        </>
    )
}
