/* eslint-disable */

import { Form } from "antd"
import { useCallback, useEffect, useState } from "react"
import { HeaderComponent } from "components/services/invoice/header"
import { ParamsInvoiceForm } from "components/services/invoice/params"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { invoicesActions } from "redux/actions/invoices"
import { emptyDate } from "modules/undersupply"
import { downloadExcel } from "containers/main/excel"
import { invoiceApi } from "api/invoice/api"
import { IExcelInvoicesRequest } from "api/invoice/types"
import { DateFormat, IPeriod, IPeriodString } from "types"
import { useAppDispatch } from "redux/store"
import dayjs from "dayjs"

export const HeaderContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const user = useSelector((state: IRootState) => state.user)
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.invoice
    )
    const [parametersVisible, setParametersVisible] = useState(false)
    const stateInvoices = useSelector((state: IRootState) => state.invoices)

    const [newStartDate, setNewStartDate] = useState(
        stateInvoices.period.startDate
    )
    const [newEndDate, setNewEndDate] = useState(stateInvoices.period.endDate)

    const [newPaymentStartDate, setNewPaymentStartDate] = useState(
        stateInvoices.paymentPeriod.startDate
    )
    const [newPaymentEndDate, setNewPaymentEndDate] = useState(
        stateInvoices.paymentPeriod.endDate
    )

    const [excelInvoicesDownloadPerformFetch] =
        invoiceApi.endpoints.getExcelInvoices.useLazyQuery()

    const [form] = Form.useForm()
    useEffect(() => {
        setNewStartDate(stateInvoices.period.startDate)
        setNewEndDate(stateInvoices.period.endDate)
        setNewPaymentStartDate(stateInvoices.paymentPeriod.startDate)
        setNewPaymentEndDate(stateInvoices.paymentPeriod.endDate)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateInvoices.period, stateInvoices.paymentPeriod])

    const applyParameters = useCallback(() => {
        dispatch(
            invoicesActions.setPeriod({
                startDate: newStartDate,
                endDate: newEndDate,
            } as IPeriodString)
        )
        dispatch(
            invoicesActions.setPaymentPeriod({
                startDate: newPaymentStartDate,
                endDate: newPaymentEndDate,
            } as IPeriod)
        )
        let value = form.getFieldValue("error")
        dispatch(invoicesActions.setErrorsChk(value))
        dispatch(invoicesActions.reLoadInvoices(true))
        dispatch(invoicesActions.reLoadRegisters(true))
        setParametersVisible(false)
    }, [
        dispatch,
        form,
        newEndDate,
        newStartDate,
        newPaymentEndDate,
        newPaymentStartDate,
    ])

    const refreshTbls = useCallback(() => {
        dispatch(invoicesActions.reLoadInvoices(true))
        dispatch(invoicesActions.reLoadRegisters(true))
    }, [dispatch])

    const datePickerOnChangeHandler = useCallback(
        (date: any, dateString: string[]) => {
            if (date === null) {
                setNewStartDate(stateInvoices.period.startDate)
                setNewEndDate(stateInvoices.period.endDate)
            } else {
                setNewStartDate(dateString[0])
                setNewEndDate(dateString[1])
            }
        },
        [stateInvoices.period.endDate, stateInvoices.period.startDate]
    )

    const datePaymentPickerOnChangeHandler = useCallback(
        (date: any, dateString: string[]) => {
            if (date === null) {
                setNewPaymentStartDate(emptyDate)
                setNewPaymentEndDate(emptyDate)
            } else {
                setNewPaymentStartDate({
                    dayjs: date[0],
                    dateString: dateString[0],
                })
                setNewPaymentEndDate({
                    dayjs: date[1],
                    dateString: dateString[1],
                })
            }
        },
        []
    )

    const setDefaultParameters = useCallback(() => {
        form.setFieldsValue({
            period: [
                dayjs(stateInvoices.period.startDate, DateFormat.toStringDD),
                dayjs(stateInvoices.period.endDate, DateFormat.toStringDD),
            ],
            paymentPeriod: [
                stateInvoices.paymentPeriod.startDate.dayjs,
                stateInvoices.paymentPeriod.endDate.dayjs,
            ],
            error: true,
        })
    }, [
        form,
        stateInvoices.period.startDate,
        stateInvoices.period.endDate,
        stateInvoices.paymentPeriod.startDate.dayjs,
        stateInvoices.paymentPeriod.endDate.dayjs,
    ])

    const handleClickExcel = useCallback(async () => {
        try {
            dispatch(invoicesActions.loadingCommon(true))
            const query: IExcelInvoicesRequest = {
                supplierId: user.currentSupplier.id,
                dateFrom: dayjs(
                    stateInvoices.period.startDate,
                    DateFormat.toStringDD
                ).format(DateFormat.toStringYYY),
                dateTo: dayjs(
                    stateInvoices.period.endDate,
                    DateFormat.toStringDD
                ).format(DateFormat.toStringYYY),
                error: stateInvoices.errorsChk,
                firms:
                    stateInvoices.invoicesFiltersValue &&
                    stateInvoices.invoicesFiltersValue.firm
                        ? stateInvoices.invoicesFiltersValue.firm.join(",")
                        : "",
                cities:
                    stateInvoices.invoicesFiltersValue &&
                    stateInvoices.invoicesFiltersValue.city
                        ? stateInvoices.invoicesFiltersValue.city.join(",")
                        : "",
                stores:
                    stateInvoices.invoicesFiltersValue &&
                    stateInvoices.invoicesFiltersValue.store
                        ? stateInvoices.invoicesFiltersValue.store.join(",")
                        : "",
                storeFormat:
                    stateInvoices.invoicesFiltersValue &&
                    stateInvoices.invoicesFiltersValue.storeFormat
                        ? stateInvoices.invoicesFiltersValue.storeFormat.join(
                              ","
                          )
                        : "",
                storages:
                    stateInvoices.invoicesFiltersValue &&
                    stateInvoices.invoicesFiltersValue.storage
                        ? stateInvoices.invoicesFiltersValue.storage.join(",")
                        : "",
                errors:
                    stateInvoices.invoicesFiltersValue &&
                    stateInvoices.invoicesFiltersValue.errors
                        ? stateInvoices.invoicesFiltersValue.errors.join(",")
                        : "",
                statuses:
                    stateInvoices.invoicesFiltersValue &&
                    stateInvoices.invoicesFiltersValue.status
                        ? stateInvoices.invoicesFiltersValue.status.join(",")
                        : "",

                paymentDateFrom: stateInvoices.paymentPeriod.startDate.dayjs
                    ? stateInvoices.paymentPeriod.startDate.dayjs.format(
                          DateFormat.toStringYYY
                      )
                    : emptyDate.dateString2,
                paymentDateTo: stateInvoices.paymentPeriod.endDate.dayjs
                    ? stateInvoices.paymentPeriod.endDate.dayjs.format(
                          DateFormat.toStringYYY
                      )
                    : emptyDate.dateString2,
            } as IExcelInvoicesRequest
            const response =
                await excelInvoicesDownloadPerformFetch(query).unwrap()
            downloadExcel(
                response.data,
                `Диспетчер документов_${user.currentSupplier.value}.xlsx`,
                () => dispatch(invoicesActions.loadingCommon(false))
            )
        } finally {
            dispatch(invoicesActions.loadingCommon(false))
        }
    }, [
        dispatch,
        excelInvoicesDownloadPerformFetch,
        stateInvoices.errorsChk,
        stateInvoices.invoicesFiltersValue,
        stateInvoices.paymentPeriod.endDate.dayjs,
        stateInvoices.paymentPeriod.startDate.dayjs,
        stateInvoices.period.endDate,
        stateInvoices.period.startDate,
        user.currentSupplier.id,
        user.currentSupplier.value,
    ])

    return (
        <>
            <HeaderComponent
                setParametersVisible={setParametersVisible}
                refreshTbls={refreshTbls}
                instruction={instruction}
                handleClickExcel={handleClickExcel}
            />
            <ParamsInvoiceForm
                form={form}
                parametersVisible={parametersVisible}
                setParametersVisible={setParametersVisible}
                period={stateInvoices.period}
                paymentPeriod={stateInvoices.paymentPeriod}
                applyParameters={applyParameters}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                datePaymentPickerOnChangeHandler={
                    datePaymentPickerOnChangeHandler
                }
                setDefaultParameters={setDefaultParameters}
            />
        </>
    )
}

export default HeaderContainer
