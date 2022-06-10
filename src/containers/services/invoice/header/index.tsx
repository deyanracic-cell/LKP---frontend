import { Form } from 'antd'
import { Fragment, useCallback, useEffect, useState } from 'react'
import { HeaderComponent } from 'components/services/invoice/header'
import { IPeriod } from 'types'
import { ParamsInvoiceForm } from 'components/services/invoice/params'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { invoicesActions } from 'redux/actions/invoices'
import { emptyDate } from 'modules/undersupply'

export const HeaderContainer: React.FC = () => {
    const dispatch = useDispatch()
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

    return (
        <Fragment>
            <HeaderComponent
                setParametersVisible={setParametersVisible}
                refreshTbls={refreshTbls}
                instruction={instruction}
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
