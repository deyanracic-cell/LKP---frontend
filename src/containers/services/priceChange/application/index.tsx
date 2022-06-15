import React, { useState, useEffect, useCallback} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { useFetch } from 'hooks'
import { FORMATS_GET, WARES_LIST_GET} from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import moment from 'moment'
import { ApplicationComponent } from 'components/services/priceChange/application'
import { IRegionPriceWaresApi, IValue, IWaresLists, IWaresListsApi } from 'types'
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
    const [columnsAdd, setColumnsAdd] = useState([])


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

    function nameNewPriceCommon(id: string, regionId?: string){
        return 'priceCommon_' + id + '_' +regionId
    }
    const check = useCallback((prevValues:any, currentValues:any , record: IWaresLists, regionId?: string) => {
       const name = nameNewPriceCommon(record.id, regionId)
        return prevValues[name] && currentValues[name] && prevValues[name] !== currentValues[name]
    },[])

    const countPer = useCallback((record: IWaresLists, regionId?: string, price?: number) => {
      const newPrice = form.getFieldValue(nameNewPriceCommon(record.id, regionId))
      return newPrice && price ? Number(newPrice/price*100-100).toFixed(2) : '';
    },[form]);


    const onInputChange = useCallback((key:string, index: number, value: string)=> {
        // const newData = [...waresList];
        // //@ts-ignore
        // newData[index][key] = Number(value);
        // setWaresList(newData);
    }, [waresList])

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
                            render: (record: IWaresLists, index: number) => {
                                const price = record.regionsPrice.find((i) => i.id === r.id)
                                return price?.lastPrice
                            }
                        },
                        {
                            title: noWrapTitle('Дата'),
                            // dataIndex: 'lastDateCommon',
                            // key: 'lastDateCommon',
                            align: 'left',
                            render: (record: IWaresLists, index: number) => {
                                const price = record.regionsPrice.find((i) => i.id === r.id)
                                return price?.lastDate ?  moment(price?.lastDate, moment.ISO_8601).format('DD.MM.YYYY') : ''
                            }
                        },

                    ]
                },
                {
                    title: noWrapTitle('Новая цена'),
                    dataIndex: 'newPriceCommon',
                    key: 'newPriceCommon',
                    align: 'right',
                    render: (newPriceCommon: string, record: IWaresLists, index: number) => {
                        return <Form.Item name={nameNewPriceCommon(record.id, r.id)}>
                            <InputNumber style={{width: '100%'}} onChange={(value: string)=>onInputChange("newPrice", index, value)}/> 
                        </Form.Item>
                    }
                },
                {
                    title: noWrapTitle('Комментарий'),
                    // dataIndex: 'comment',
                    // key: 'comment',
                    align: 'right',
                    render: (record: IWaresLists, index: number) => {
                        const price = record.regionsPrice.find((i) => i.id === r.id)
                        return price?.comment
                    }
                },
                {
                    title: <span style={{whiteSpace: "nowrap"}}>Цена на <br/> начало года</span>,
                    // dataIndex: 'yearPriceCommon',
                    // key: 'yearPriceCommon',
                    align: 'right',
                    render: (record: IWaresLists, index: number) => {
                        const price = record.regionsPrice.find((i) => i.id === r.id)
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
                            render: (id: string, record: IWaresLists) => {
                                return <Form.Item 
                                shouldUpdate={(prevValues, currentValues)=> check(prevValues, currentValues, record, r.id)}>
                                {() => {
                                  return countPer(record, r.id, record.regionsPrice.find((i) => i.id === r.id)?.lastPrice);
                                }}
                                </Form.Item>
                            }
                        },
                        {
                            title: noWrapTitle('от начала года'),
                            dataIndex: 'newPerYear',
                            key: 'newPerYear',
                            align: 'right',
                            render: (id: string, record: IWaresLists) => {
                                return <Form.Item 
                                shouldUpdate={(prevValues, currentValues)=> check(prevValues, currentValues, record, r.id)}>
                                {() => {
                                  return countPer(record, r.id, record.regionsPrice.find((i) => i.id === r.id)?.yearPrice);
                                }}
                                </Form.Item>
                            }
                        },
                    ]
                }

            ]
        }))

    },[check, countPer, onInputChange])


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
        //@ts-ignore
        setColumnsAdd(getColumnsAdd(regions))
        return tableContent
    }, [getColumnsAdd])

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
            onInputChange={onInputChange}
            columnsAdd={columnsAdd}
        />
    )
}
