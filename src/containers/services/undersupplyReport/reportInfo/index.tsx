import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { UNDERSUPPLY_REPORT } from 'modules/endpoints'
import {PageHeaderReportSupplierForm} from 'components/services/undersupplyReport/pageHeader'
import {UndersupplyInfoForm} from 'components/services/undersupplyReport/reportInfo'
import { objToQueryString, useFetch } from 'hooks'
import {DateType} from 'types'
import { emptyDate } from 'modules/undersupply'
import { checkFetchResponse, openNotification } from 'modules/common'
import { ParamsUndersupplyReportForm } from 'components/services/undersupplyReport/params'
import { Form } from 'antd'
import moment from 'moment'
import { commonActions } from 'redux/actions'

export const UndersupplyReportContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector(
        (state: IRootState) => state.common
    )
    const [undersupplyInfo, setUndersupplyInfo] = useState([])
    const [parametersVisible, setParametersVisible] = useState(false)
    const [formatsParamsValue, setFormatsParamsValue] = useState(false)
    const [citiesParamsValue, setCitiesParamsValue] = useState(false)
    const [form] = Form.useForm()

    const {
        response: undersupplyInformationResponse,
        performFetch: undersupplyInformationPerformFetch,
    } = useFetch(UNDERSUPPLY_REPORT) 
    const defaultStartDate ={
        moment: moment().startOf('month') ,
        dateString: moment().startOf('month').format('DD-MM-YYYY'),
    } as DateType  
    const defaultEndDate = {
        moment: moment(),
        dateString: moment().format('DD-MM-YYYY'),
    } as DateType
    const [newStartDate, setNewStartDate] = useState(defaultStartDate)   
    const [newEndDate, setNewEndDate] = useState(defaultEndDate)
    const gridRef = useRef();

    useEffect(() => {
        dispatch(
            commonActions.getFilterShops({
                formats: formatsParamsValue,
                cities: citiesParamsValue,
            })
        )
    }, [formatsParamsValue, citiesParamsValue, dispatch])
    

    useEffect(() => {
        const shops = stateCommon.filterShops.map((param) => (param.id))
        form.setFieldsValue({
            shops: shops
        })
    }, [form, stateCommon.filterShops])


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


    const refreshTableContent = useCallback(() => {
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
            const formValues = form.getFieldsValue(['shops', 'producers', 'segments'])
            const params = {
                            dateFrom: newStartDate.moment.format('YYYY-MM-DD'),
                            dateTo: newEndDate.moment.format('YYYY-MM-DD'),
                            stores: formValues.shops,
                            manufacturers: formValues.producers,
                            segments: formValues.segments,
                        }            
            const queryString = objToQueryString(params)
            undersupplyInformationPerformFetch({
                parameters: [currentSupplier.id + '?'+queryString],
            })
        } 
    },[currentSupplier.id, form, newEndDate.moment, newStartDate, undersupplyInformationPerformFetch])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(emptyDate)
            setNewEndDate(emptyDate)
        } else {
            setNewStartDate({ moment: date[0], dateString: dateString[0] })
            setNewEndDate({ moment: date[1], dateString: dateString[1] })
        }
    } 

    const setDefaultParameters = () => {
        form.setFieldsValue({
            // period: [
            //     defaultStartDate.moment,
            //     defaultEndDate.moment,
            // ],
            formats: stateCommon.availableFormats.map((param) => (param.id)),
            cities: stateCommon.availableCities.map((param) => (param.id)),
            shops: stateCommon.availableShops.map((param) => (param.id)),
            producers: [],
            segments: []
        })
        dispatch(
            commonActions.loadFilterShops(stateCommon.availableShops)
        )  
    }   

    return (        
        <div className="div-common" style={{height: '100%'}}>
            <PageHeaderReportSupplierForm 
                refreshTableContent={refreshTableContent}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                setParametersVisible={setParametersVisible}
                startDate={newStartDate}
                endDate={newEndDate}
            />
            <ParamsUndersupplyReportForm
                form={form}
                parametersVisible={parametersVisible}
                setParametersVisible={setParametersVisible}
                refreshTableContent={refreshTableContent}
                datePickerOnChangeHandler={datePickerOnChangeHandler}

                // startDate={newStartDate}
                // endDate={newEndDate}
                setDefaultParameters={setDefaultParameters}

                stateCommon={stateCommon}
                formatsParamsValue={formatsParamsValue}
                setFormatsParamsValue={setFormatsParamsValue}
                citiesParamsValue={citiesParamsValue}
                setCitiesParamsValue={setCitiesParamsValue}
            />
            {currentSupplier.value &&  (
                <UndersupplyInfoForm data={undersupplyInfo} gridRef={gridRef} />
            )}
        </div>
    )
}

