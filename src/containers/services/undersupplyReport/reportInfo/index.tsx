import React, { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { UNDERSUPPLY_REPORT } from 'modules/endpoints'
import PageHeaderReportSupplierForm from 'components/services/undersupplyReport/pageHeader'
import UndersupplyInfoForm from 'components/services/undersupplyReport/reportInfo'
import { useFetch } from 'hooks'
import {DateType} from 'types'
import { emptyDate } from 'modules/undersupply'
import { checkFetchResponse, openNotification } from 'modules/common'

function UndersupplyReportContainer() {
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [undersupplyInfo, setUndersupplyInfo] = useState([])

    const {
        response: undersupplyInformationResponse,
        performFetch: undersupplyInformationPerformFetch,
    } = useFetch(UNDERSUPPLY_REPORT)

    
    const [newStartDate, setNewStartDate] = useState(emptyDate as DateType)
    const [newEndDate, setNewEndDate] = useState(emptyDate as DateType)
    const gridRef = useRef();


    useEffect(() => {
        const checkResult = checkFetchResponse(undersupplyInformationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            //@ts-ignore
            gridRef.current.api.hideOverlay();
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        setUndersupplyInfo(checkResult.data)       
        //@ts-ignore
        gridRef.current.api.hideOverlay();
    }, [undersupplyInformationResponse])


    const refreshTableContent = () => {
        if (newStartDate === emptyDate || newStartDate === emptyDate){   
            setUndersupplyInfo([])         
            openNotification('error', 'Ошибка', 'Выберите период!')
            return
        }
        else if (currentSupplier.id === '') {         
            setUndersupplyInfo([])  
            openNotification('error', 'Ошибка', 'Не настроен поставщик!')   
            return         
        } 
        else {
            //@ts-ignore
            gridRef.current.api.showLoadingOverlay();
            undersupplyInformationPerformFetch({
                parameters: [currentSupplier.id + '?start='+newStartDate.moment.format('YYYY-MM-DD')+'&end='+newEndDate.moment.format('YYYY-MM-DD')],
                // parameters: [currentSupplier.id + '?start=2021-07-19&end=2021-08-19'],
            })
        } 
    }

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(emptyDate)
            setNewEndDate(emptyDate)
        } else {
            setNewStartDate({ moment: date[0], dateString: dateString[0] })
            setNewEndDate({ moment: date[1], dateString: dateString[1] })
        }
    }    

    return (        
        <div className="div-common" style={{height: '100%'}}>
            <PageHeaderReportSupplierForm 
                refreshTableContent={refreshTableContent}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
            />
            {currentSupplier.value &&  (
                <UndersupplyInfoForm data={undersupplyInfo} gridRef={gridRef} />
            )}
        </div>
    )
}


export default UndersupplyReportContainer

