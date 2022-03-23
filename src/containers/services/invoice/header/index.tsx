import { Form} from 'antd'
import { Fragment, useEffect, useState } from 'react'
import { HeaderComponent } from 'components/services/invoice/header'
import { IPeriod } from 'types'
import { ParamsInvoiceForm } from 'components/services/invoice/params'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { invoicesActions } from 'redux/actions/invoices'


export const HeaderContainer: React.FC = () => {   
    const dispatch = useDispatch()
    const [parametersVisible, setParametersVisible] = useState(false)
    const stateInvoices = useSelector(
        (state: IRootState) => state.invoices
    )

    const [newStartDate, setNewStartDate] = useState(stateInvoices.period.startDate)
    const [newEndDate, setNewEndDate] = useState(stateInvoices.period.endDate)

    const [form] = Form.useForm()
    useEffect(() => {
        setNewStartDate(stateInvoices.period.startDate)
        setNewEndDate(stateInvoices.period.endDate)
    }, [stateInvoices.period])

    const applyParameters = () => {   
        dispatch(
            invoicesActions.setPeriod({
                startDate: newStartDate,
                endDate: newEndDate,
            } as IPeriod)
        )
        // dispatch(invoicesActions.reLoadRegisters(true))
        let value = form.getFieldValue('error')
        dispatch(invoicesActions.setErrorsChk(value))
        dispatch(invoicesActions.reLoadInvoices(true))
        dispatch(invoicesActions.reLoadRegisters(true))
        setParametersVisible(false)        
    }

    const refreshTbls = () => {  
        dispatch(invoicesActions.reLoadInvoices(true))
        dispatch(invoicesActions.reLoadRegisters(true))
        // setParametersVisible(false)        
    }

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(stateInvoices.period.startDate)
            setNewEndDate(stateInvoices.period.endDate)
        } else {
            setNewStartDate({ moment: date[0], dateString: dateString[0] })
            setNewEndDate({ moment: date[1], dateString: dateString[1] })
        }
    }

    const setDefaultParameters = () => {
        form.setFieldsValue({
            period: [
                stateInvoices.period.startDate.moment,
                stateInvoices.period.endDate.moment,
            ],
            error: true
        }) 
    }

    return (<Fragment>
        <HeaderComponent
            setParametersVisible={setParametersVisible}
            refreshTbls={refreshTbls}
        />
        <ParamsInvoiceForm
            form={form}
            parametersVisible={parametersVisible}
            setParametersVisible={setParametersVisible}
            period={stateInvoices.period}
            applyParameters={applyParameters}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            setDefaultParameters={setDefaultParameters}
        />
        </Fragment>
    )
}

export default HeaderContainer
