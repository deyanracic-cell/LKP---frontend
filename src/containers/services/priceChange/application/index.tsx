import React, { useState, useEffect, useCallback} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { useFetch } from 'hooks'
import { ADD_PRICE_CHANGE_APPLICATION, FORMATS_GET, WARES_LIST_GET} from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import moment from 'moment'
import { ApplicationComponent } from 'components/services/priceChange/application'
import { IChangeWaresPriceApi, IPriceChangeApplicationDataAddApi, IRegionPriceWaresApi, IRegionsPriceApi, IValue, IWaresLists, IWaresListsApi } from 'types'
import { priceChangeActions } from 'redux/actions'
import { CheckboxOptionType, Form, InputNumber } from 'antd'
import { noWrapTitle } from 'modules/utils'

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
    const [regions, setRegions] = useState([] as IValue[])
    const [editPriceRows, setEditPriceRows] = useState([] as string[])

    


    const { 
        response: waresListResponse, 
        performFetch: waresListPerformFetch } =
        useFetch(WARES_LIST_GET)  

    const { 
        response: formatsResponse, 
        performFetch: formatsPerformFetch } =
        useFetch(FORMATS_GET)    

    const { 
        response: addPriceChangeApplicationResponse, 
        performFetch: addPriceChangeApplicationPerformFetch } =
        useFetch(ADD_PRICE_CHANGE_APPLICATION) 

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

    function nameNewPriceCommon(id: string, regionId?: string){
        return 'priceCommon_' + id + '_' +regionId
    }
    const check = useCallback((prevValues:any, currentValues:any , record: IWaresLists, regionId?: string) => {
       const name = nameNewPriceCommon(record.id, regionId)
        return ( prevValues[name] || currentValues[name]) && prevValues[name] !== currentValues[name]
    },[])

    const countPer = useCallback((record: IWaresLists, regionId?: string, price?: number) => {
      const newPrice = form.getFieldValue(nameNewPriceCommon(record.id, regionId))
      return newPrice && price ? Number(newPrice/price*100-100).toFixed(2) : '';
    },[form]);


    const onInputChange = useCallback((key:string, index: number, value: string | number, regionId: string, recordId: string)=> {
        const newData = [...waresList];
        newData[index].regionsPrice.map((i: IRegionPriceWaresApi) => {
            if (i.id === regionId){
                //@ts-ignore
                i[key] = value
            }
            return i            
        })
        if(key === 'newPrice'){
            const array =[...editPriceRows]
            if(value){
                if(!editPriceRows.includes(recordId)){
                    array.push(recordId)
                    setEditPriceRows(array)
                }
            }
            else{
                setEditPriceRows(array.filter((i: string) => { return i !== recordId }))
            }
        }
        setWaresList(newData);
    },[editPriceRows, waresList])

    const getColumnsAdd = useCallback((regions: IValue[]) => {
        return regions.map((r:IValue) => ({
            title: r.value,
            children: [
                {
                    title: noWrapTitle('Последние изменения'),
                    children: [
                        {
                            title: noWrapTitle('Цена (текущая)'),
                            align: 'right',
                            width: 120,
                            render: (column: IWaresLists, record: IWaresLists, index: number) => {
                                const price = record.regionsPrice.find((i: IRegionPriceWaresApi) => i.id === r.id)
                                return price?.lastPrice
                            }
                        },
                        {
                            title: noWrapTitle('Дата'),
                            // dataIndex: 'lastDateCommon',
                            // key: 'lastDateCommon',
                            align: 'left',
                            width: 90,
                            render: (column: IWaresLists, record: IWaresLists, index: number) => {
                                const price = record.regionsPrice.find((i: IRegionPriceWaresApi) => i.id === r.id)
                                return price?.lastDate ?  moment(price?.lastDate, moment.ISO_8601).format('DD.MM.YYYY') : ''
                            }
                        },

                    ]
                },
                {
                    title: noWrapTitle('Новая цена'),
                    align: 'right',
                    width: 120,
                    render: (column: IWaresLists,  record: IWaresLists, index: number) => {
                        return <Form.Item name={nameNewPriceCommon(record.id, r.id)}>
                            <InputNumber min="0" style={{width: '100%'}} onChange={(value: string)=>onInputChange("newPrice", index, value, r.id, record.id)}/> 
                        </Form.Item>
                    }
                },
                {
                    title: noWrapTitle('Комментарий'),
                    // dataIndex: 'comment',
                    // key: 'comment',
                    align: 'right',
                    width: 120,
                    render: (column: IWaresLists, record: IWaresLists, index: number) => {
                        const price = record.regionsPrice.find((i: IRegionPriceWaresApi) => i.id === r.id)
                        return price?.comment
                    }
                },
                {
                    title: <span style={{whiteSpace: "nowrap"}}>Цена на <br/> начало года</span>,
                    // dataIndex: 'yearPriceCommon',
                    // key: 'yearPriceCommon',
                    align: 'right',
                    width: 95,
                    render: (column: IWaresLists, record: IWaresLists, index: number) => {
                        const price = record.regionsPrice.find((i: IRegionPriceWaresApi) => i.id === r.id)
                        return price?.yearPrice
                    }
                },
                {
                    title: noWrapTitle('Процент изменения цены'),
                    children: [
                        {
                            title: noWrapTitle('от текущей'),
                            dataIndex: 'id',
                            key: 'id',
                            align: 'right',
                            width: 90,
                            render: (id: string, record: IWaresLists) => {
                                return <Form.Item 
                                shouldUpdate={(prevValues, currentValues)=> check(prevValues, currentValues, record, r.id)}>
                                {() => {
                                  return countPer(record, r.id, record.regionsPrice.find((i: IRegionPriceWaresApi) => i.id === r.id)?.lastPrice);
                                }}
                                </Form.Item>
                            }
                        },
                        {
                            title: noWrapTitle('от начала года'),
                            dataIndex: 'newPerYear',
                            key: 'newPerYear',
                            align: 'right',
                            width: 110,
                            render: (id: string, record: IWaresLists) => {
                                return <Form.Item 
                                shouldUpdate={(prevValues, currentValues)=> check(prevValues, currentValues, record, r.id)}>
                                {() => {
                                  return countPer(record, r.id, record.regionsPrice.find((i: IRegionPriceWaresApi) => i.id === r.id)?.yearPrice);
                                }}
                                </Form.Item>
                            }
                        },
                    ]
                }

            ]
        }))

    }, [check, countPer, onInputChange])


    const getTableContent = useCallback((data: IWaresListsApi[]) => {
        const tableContent: IWaresLists[] = []
        const regionId: string[] = []
        const regions: IValue[] = []
        data.forEach((i: IWaresListsApi) =>  {
            i.regionsPrice.forEach((r: IRegionPriceWaresApi)=> {
                if (!regionId.includes(r.id)){
                    regionId.push(r.id)  
                    regions.push({id: r.id, value: r.value})  
                }
            })
            tableContent.push({
                id: i.id,
                activity: i.activity,
                name: i.name,
                code: i.code,
                producer: i.producer,
                regionsPrice: i.regionsPrice,
            })
        })
        return {tableContent: tableContent, regions: regions}
    }, [])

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
        const data = getTableContent(checkResult.data as IWaresListsApi[])
        setEditPriceRows([])
        setWaresList(data.tableContent)
        setRegions(data.regions)
        setLoading(false)
    }, [waresListResponse])

    const closeModal = useCallback(()=> {
        dispatch(priceChangeActions.setViewApplicationAdd(false))
    }, [dispatch])

    const applyParameters = async (status: string) => {
        try {
            setLoading(true)
            const values = await form.validateFields()
            if(!editPriceRows.length){
                openNotification(
                    'error',
                    'Ошибка при сохранении заявки',
                    'Нет данных для изменения'
                )
                setLoading(false)
                return false

            }
            
            const changeWaresPrice: IChangeWaresPriceApi[] = []
            waresList.forEach((record: IWaresLists)=>{
                if (editPriceRows.includes(record.id)){
                    const regionsPrice: IRegionsPriceApi[] =[]
                    record.regionsPrice.forEach((p: IRegionPriceWaresApi) => {                            
                        if ( p.newPrice) 
                        regionsPrice.push({regionId: p.id, newPrice: p.newPrice, comment: p.comment } as IRegionsPriceApi)
                    })
                    changeWaresPrice.push({
                        id: record.id,
                        regionsPrice: regionsPrice
                    })
            }})

            const requestData: IPriceChangeApplicationDataAddApi = {
                format: values.format,
                comment: values.comment,
                waresGroup: priceChangeState.waresGroup?.id,
                dateFrom: values.dateFrom.format('YYYY-MM-DD'),
                changeWaresPrice: changeWaresPrice,
                supplierId: currentSupplier.id,
                status: status
            }

            addPriceChangeApplicationPerformFetch({
                data: requestData,
            })
        } catch (error: any) {
            setLoading(false)
            if (error && 'message' in error)
                openNotification(
                    'error',
                    'Ошибка при сохранении заявки',
                    error.message
                )
        }
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(addPriceChangeApplicationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification(
                'error',
                'Ошибка при сохранении заявки',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
        closeModal()        
        dispatch(priceChangeActions.reLoadApplications(true))
        setLoading(false)
    }, [addPriceChangeApplicationResponse])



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
            regions={regions}
            getColumnsAdd={getColumnsAdd}
            applyParameters={applyParameters}
        />
    )
}
