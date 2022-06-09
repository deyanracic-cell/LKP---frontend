import React, { useState, useEffect, useCallback} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { useFetch } from 'hooks'
import { FORMATS_GET, WARES_LIST_GET} from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import moment from 'moment'
import { ApplicationComponent } from 'components/services/priceChange/application'
import { IValue, IWaresLists, IWaresListsApi } from 'types'
import { priceChangeActions } from 'redux/actions'
import { CheckboxOptionType, Form } from 'antd'

export const ApplicationContainer: React.FC = () => {
    const dispatch = useDispatch()  
    
    const [form] = Form.useForm()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )
    const [loading, setLoading] = useState(false)
    const [waresList, setWaresList] = useState([] as IWaresLists[])
    const [formats, setFormats] = useState([] as CheckboxOptionType[])
    const [activeWares, setActiveWares] = useState(false)


    const { 
        response: waresListResponse, 
        performFetch: waresListPerformFetch } =
        useFetch(WARES_LIST_GET)  

    const { 
        response: formatsResponse, 
        performFetch: formatsPerformFetch } =
        useFetch(FORMATS_GET)    

    useEffect(() => {
        formatsPerformFetch()
    }, [])

    useEffect(() => {
        const checkResult = checkFetchResponse(formatsResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            // setLoading(false)
            openNotification(
                'error',
                'Ошибка получения списка товаров прайс-листа',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
        const data = (checkResult.data as IValue[]).map((i: IValue) => ({label: i.value, value: i.id}))
        setFormats(data)
        // setLoading(false)
    }, [formatsResponse])


    const getTableContent = (data: IWaresListsApi[]) => {
        const tableContent: IWaresLists[] = data.map((i: IWaresListsApi) =>  ({
            id: i.id,
            activity: i.activity,
            name: i.name,
            code: i.code,
            producer: i.producer,
            lastPriceCommon: i.commonPrice.lastPrice,
            lastDateCommon: moment(i.commonPrice.lastDate, moment.ISO_8601).format('DD.MM.YYYY'),
            newPriceCommon: i.commonPrice.newPrice,
            yearPriceCommon: i.commonPrice.yearPrice,
            commentCommon: i.commonPrice.comment
        }))
        return tableContent
    }

    useEffect(() => {
        if(priceChangeState.viewApplicationAdd){
            setLoading(true)
            waresListPerformFetch({parameters: {supplierId: currentSupplier.id, waresGroup: priceChangeState.waresGroup}, query:{ activity: activeWares}})
        }
    }, [currentSupplier, priceChangeState.viewApplicationAdd, priceChangeState.waresGroup, waresListPerformFetch, activeWares])

    useEffect(() => {
        const checkResult = checkFetchResponse(waresListResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification(
                'error',
                'Ошибка получения списка товаров прайс-листа',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
        const data = checkResult.data as IWaresListsApi[]
        setWaresList(getTableContent(data))
        setLoading(false)
    }, [waresListResponse])

    const closeModal = useCallback(()=> {
        dispatch(priceChangeActions.setViewApplicationAdd(false))
    }, [dispatch])

    return (
        <ApplicationComponent
            form={form}
            loading={loading}
            data={waresList}
            closeModal={closeModal}
            visible={priceChangeState.viewApplicationAdd}
            formats={formats}
            waresGroup={priceChangeState.waresGroup?.value}
            setActiveWares={setActiveWares}
            activeWares={activeWares}
        />
    )
}
