import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { UNDERSUPPLY_REPORT } from 'modules/endpoints'
import { PageHeaderReportSupplierForm } from 'components/services/undersupplyReport/pageHeader'
import { UndersupplyInfoForm } from 'components/services/undersupplyReport/reportInfo'
import { useFetch } from 'hooks'
import {
    DateType,
    IUndersupplyReportInfo,
    IUndersupplyReportInfoApi,
} from 'types'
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
    const stateCommon = useSelector((state: IRootState) => state.common)
    const [undersupplyInfo, setUndersupplyInfo] = useState(
        [] as IUndersupplyReportInfo[]
    )
    const [parametersVisible, setParametersVisible] = useState(false)
    const [formatsParamsValue, setFormatsParamsValue] = useState(false)
    const [citiesParamsValue, setCitiesParamsValue] = useState(false)
    const [form] = Form.useForm()

    const {
        response: undersupplyInformationResponse,
        performFetch: undersupplyInformationPerformFetch,
    } = useFetch(UNDERSUPPLY_REPORT)
    const defaultStartDate = {
        moment: moment().startOf('month'),
        dateString: moment().startOf('month').format('DD-MM-YYYY'),
    } as DateType
    const defaultEndDate = {
        moment: moment(),
        dateString: moment().format('DD-MM-YYYY'),
    } as DateType
    const [newStartDate, setNewStartDate] = useState(defaultStartDate)
    const [newEndDate, setNewEndDate] = useState(defaultEndDate)
    const gridRef = useRef()

    useEffect(() => {
        dispatch(
            commonActions.getFilterStores({
                formats: formatsParamsValue,
                cities: citiesParamsValue,
            })
        )
    }, [formatsParamsValue, citiesParamsValue, dispatch])

    useEffect(() => {
        const stores = stateCommon.filterStores.map((param) => param.id)
        form.setFieldsValue({
            stores: stores,
        })
    }, [form, stateCommon.filterStores])

    const getData = (data: IUndersupplyReportInfoApi[]) => {
        return data.map(
            (i: IUndersupplyReportInfoApi) =>
                ({
                    store: i.store,
                    item: i.item,
                    quantityOrdered: i.quantityOrdered,
                    sumOrdered: i.sumOrdered,
                    quantityBrought: i.quantityBrought,
                    sumBrought: i.sumBrought,
                    quantityUnderdelivery: i.quantityUnderdelivery,
                    sumUnderdelivery: i.sumUnderdelivery,
                    segment: i.segment,
                    family: i.family,
                    category: i.category,
                    itemCode: i.itemCode,
                    vendorCode: i.vendorCode,
                    producer: i.producer,
                    orderNumber: i.orderNumber,
                    orderDate: i.orderDate
                        ? moment(i.orderDate, moment.ISO_8601).format(
                              'DD.MM.YYYY'
                          )
                        : '',
                    receiptDate: i.receiptDate
                        ? moment(i.receiptDate, moment.ISO_8601).format(
                              'DD.MM.YYYY'
                          )
                        : '',
                    documentDate: i.documentDate,
                    numberTtn: i.numberTtn,
                    city: i.city,
                    format: i.format,
                    promoType: i.promoType,
                    promoPeriodPurchase: i.promoType ? moment(i.promoStartDatePurchase, moment.ISO_8601).format('DD.MM.YYYY') + '-' + moment(i.promoEndDatePurchase, moment.ISO_8601).format('DD.MM.YYYY') : '',
                    promoPeriod: i.promoType ? moment(i.promoStartDate, moment.ISO_8601).format('DD.MM.YYYY') + '-' + moment(i.promoEndDate, moment.ISO_8601).format('DD.MM.YYYY') : '',
                    providerUnderdeliveryQuantity: i.providerUnderdeliveryQuantity,
                    providerUnderdeliverySum: i.providerUnderdeliverySum,
                    customerUnderdeliveryQuantity: i.customerUnderdeliveryQuantity,
                    customerUnderdeliverySum: i.customerUnderdeliverySum,
                    reasonUnderdelivery: i.reasonUnderdelivery,
                    serviceLevelQuantity: i.serviceLevelQuantity,
                    serviceLevelSum: i.serviceLevelSum,
                } as IUndersupplyReportInfo)
        )
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(undersupplyInformationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            //@ts-ignore
            gridRef.current.api.hideOverlay()
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        setUndersupplyInfo(getData(checkResult.data))
        //@ts-ignore
        gridRef.current.api.hideOverlay()
    }, [undersupplyInformationResponse])

    const refreshTableContent = useCallback(() => {
        if (newStartDate === emptyDate || newStartDate === emptyDate) {
            setUndersupplyInfo([])
            openNotification('error', 'Ошибка', 'Выберите период!')
            return
        } else if (currentSupplier.id === '') {
            setUndersupplyInfo([])
            openNotification('error', 'Ошибка', 'Не настроен поставщик!')
            return
        } else {
            //@ts-ignore
            gridRef.current.api.showLoadingOverlay()
            const formValues = form.getFieldsValue([
                'stores',
                'producers',
                'segments',
            ])
            undersupplyInformationPerformFetch({
                parameters: { supplierCode: currentSupplier.id },
                query: {
                    dateFrom: newStartDate.moment.format('DD.MM.YYYY'),
                    dateTo: newEndDate.moment.format('DD.MM.YYYY'),
                    stores: formValues.stores,
                    producers: formValues.producers,
                    segments: formValues.segments,
                },
            })
        }
    }, [
        currentSupplier.id,
        form,
        newEndDate.moment,
        newStartDate,
        undersupplyInformationPerformFetch,
    ])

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
            formats: stateCommon.availableFormats.map((param) => param.id),
            cities: stateCommon.availableCities.map((param) => param.id),
            stores: stateCommon.availableStores.map((param) => param.id),
            producers: [],
            segments: [],
        })
        dispatch(commonActions.loadFilterStores(stateCommon.availableStores))
    }

    const onFirstDataRendered = useCallback(() => {
        const allColumnIds: string[] = [];
        //@ts-ignore
        gridRef.current.columnApi.getAllColumns().forEach((column: any) => {
          allColumnIds.push(column.getId());
        });
        //@ts-ignore
        gridRef.current.columnApi.autoSizeColumns(allColumnIds, false);
        //@ts-ignore
    //   gridRef.current.api.sizeColumnsToFit();
    }, []);

    return (
        <div className="div-common" style={{ height: '100%' }}>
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
            {currentSupplier.value && (
                <UndersupplyInfoForm data={undersupplyInfo} gridRef={gridRef} onFirstDataRendered={onFirstDataRendered} />
            )}
        </div>
    )
}
