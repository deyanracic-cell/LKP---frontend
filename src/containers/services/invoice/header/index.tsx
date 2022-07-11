import { Form } from 'antd'
import { Fragment, useCallback, useEffect, useState } from 'react'
import { HeaderComponent } from 'components/services/invoice/header'
import { IInvoicesExcelQueryApi, IPeriod } from 'types'
import { ParamsInvoiceForm } from 'components/services/invoice/params'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { invoicesActions } from 'redux/actions/invoices'
import { emptyDate } from 'modules/undersupply'
import { useFetch } from 'hooks'
import { INVOICES_EXCEL_DOWNLOAD } from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import { downloadExcel } from 'containers/main/excel'

export const HeaderContainer: React.FC = () => {
    const dispatch = useDispatch()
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

    const {
        response: excelInvoicesDownloadResponse,
        performFetch: excelInvoicesDownloadPerformFetch,
    } = useFetch(INVOICES_EXCEL_DOWNLOAD)

    const [form] = Form.useForm()
    useEffect(() => {
        setNewStartDate(stateInvoices.period.startDate)
        setNewEndDate(stateInvoices.period.endDate)
        setNewPaymentStartDate(stateInvoices.paymentPeriod.startDate)
        setNewPaymentEndDate(stateInvoices.paymentPeriod.endDate)
    }, [stateInvoices.period, stateInvoices.paymentPeriod])

    const applyParameters = useCallback(() => {
        dispatch(
            invoicesActions.setPeriod({
                startDate: newStartDate,
                endDate: newEndDate,
            } as IPeriod)
        )
        dispatch(
            invoicesActions.setPaymentPeriod({
                startDate: newPaymentStartDate,
                endDate: newPaymentEndDate,
            } as IPeriod)
        )
        let value = form.getFieldValue('error')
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
                setNewStartDate({ moment: date[0], dateString: dateString[0] })
                setNewEndDate({ moment: date[1], dateString: dateString[1] })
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
                    moment: date[0],
                    dateString: dateString[0],
                })
                setNewPaymentEndDate({
                    moment: date[1],
                    dateString: dateString[1],
                })
            }
        },
        []
    )

    const setDefaultParameters = useCallback(() => {
        form.setFieldsValue({
            period: [
                stateInvoices.period.startDate.moment,
                stateInvoices.period.endDate.moment,
            ],
            paymentPeriod: [
                stateInvoices.paymentPeriod.startDate.moment,
                stateInvoices.paymentPeriod.endDate.moment,
            ],
            error: true,
        })
    }, [
        form,
        stateInvoices.period.endDate.moment,
        stateInvoices.period.startDate.moment,
        stateInvoices.paymentPeriod.endDate.moment,
        stateInvoices.paymentPeriod.startDate.moment,
    ])
    

    useEffect(() => {
        const checkResult = checkFetchResponse(excelInvoicesDownloadResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(invoicesActions.loadingInvoices(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        downloadExcel(checkResult.data, `Диспетчер документов_${user.currentSupplier.value}.xlsx`, 'invoicesDownloadExcel' )
        dispatch(invoicesActions.loadingInvoices(false))
    }, [excelInvoicesDownloadResponse])

    const handleClickExcel = () => {
        dispatch(invoicesActions.loadingInvoices(true))        
        const query: IInvoicesExcelQueryApi = {
            supplierId: user.currentSupplier.id,
            dateFrom:
                stateInvoices.period.startDate.moment.format(
                    'YYYY-MM-DD'
                ),
            dateTo: stateInvoices.period.endDate.moment.format(
                'YYYY-MM-DD'
            ),
            error: stateInvoices.errorsChk,
            firms: stateInvoices.invoicesFiltersValue && stateInvoices.invoicesFiltersValue.firm
                ? stateInvoices.invoicesFiltersValue.firm.join(',')
                : '',
            cities: stateInvoices.invoicesFiltersValue && stateInvoices.invoicesFiltersValue.city
                ? stateInvoices.invoicesFiltersValue.city.join(',')
                : '',
            stores: stateInvoices.invoicesFiltersValue && stateInvoices.invoicesFiltersValue.store
                ? stateInvoices.invoicesFiltersValue.store.join(',')
                : '',
            storeFormat: stateInvoices.invoicesFiltersValue && stateInvoices.invoicesFiltersValue.storeFormat
                ? stateInvoices.invoicesFiltersValue.storeFormat.join(',')
                : '',
            storages: stateInvoices.invoicesFiltersValue && stateInvoices.invoicesFiltersValue.storage
                ? stateInvoices.invoicesFiltersValue.storage.join(',')
                : '',
            errors: stateInvoices.invoicesFiltersValue && stateInvoices.invoicesFiltersValue.errors
                ? stateInvoices.invoicesFiltersValue.errors.join(',')
                : '',
            statuses:  stateInvoices.invoicesFiltersValue && stateInvoices.invoicesFiltersValue.status
                ? stateInvoices.invoicesFiltersValue.status.join(',')
                : '',

            paymentDateFrom: stateInvoices.paymentPeriod.startDate
                .moment
                ? stateInvoices.paymentPeriod.startDate.moment.format(
                        'YYYY-MM-DD'
                    )
                : emptyDate.dateString2,
            paymentDateTo: stateInvoices.paymentPeriod.endDate.moment
                ? stateInvoices.paymentPeriod.endDate.moment.format(
                        'YYYY-MM-DD'
                    )
                : emptyDate.dateString2,
        } as IInvoicesExcelQueryApi
        excelInvoicesDownloadPerformFetch({
            query: query
        })
    }

    return (
        <Fragment>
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
        </Fragment>
    )
}

export default HeaderContainer
