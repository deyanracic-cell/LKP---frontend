import { Form } from 'antd'
import { outsourcingApi } from 'api/outsourcing/api'
import {
    IOutsourcingSheetCompletedRequest,
    IOutsourcingWorkRaitingData,
} from 'api/outsourcing/types'
import { OutsourcingWorkRatingForm } from 'components/services/outsourcing/reports/workrating'
import dayjs from 'dayjs'
import { openNotification } from 'modules/common'
import { printPage } from 'modules/print/utils'
import { useCallback, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { DateFormat } from 'types'

const OutsourcingReportWorkRatingContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    const { data: workTypesResponse, isFetching: loadingWorkTypes } =
        outsourcingApi.endpoints.getWorkTypes.useQuery()

    const [sheetCompletedReportWorkRaitingFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.getSheetWorkRaitingReport.useMutation()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const {
        data: dataEmployees,
        refetch: refreshTableEmployees,
        isFetching: loadingEmployees,
    } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
        {
            supplierCode: currentSupplier.id,
            stores: '',
        },
    )
    const stateOutsourcingPeriod = useSelector(
        (state: IRootState) => state.outsourcing.period
    )
    const [reportResult, setReportResult] =
        useState<IOutsourcingWorkRaitingData>({
            dateFrom: new Date(),
            dateTo: new Date(),
            rows: [],
        })
    const [form] = Form.useForm()

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(stateOutsourcingPeriod.startDate, DateFormat.toStringDD),
                dayjs(stateOutsourcingPeriod.endDate, DateFormat.toStringDD),
            ],
        })
    }, [form, stateOutsourcingPeriod])

    const generateReport = useCallback(async () => {
        form.validateFields().then(async (formValues) => {
            //моковые данные, как будет готов запрос изменить
            const mockData = {
                data: {
                    dateFrom: dayjs('2024-07-01T00:00:00+03:00').toDate(),
                    dateTo: dayjs('2024-08-31T00:00:00+03:00').toDate(),
                    rows: [
                        {
                            employeeName: 'Яковлева Ольга Анатольевна',
                            employeeID: '113060d1-76f6-11ef-815a-005056911f21',
                            typeWorkName: 'Выкладка товара',
                            typeWorkID: 'd175f6fc-79f5-11ee-8152-005056911f21',
                            days: [
                                {
                                    rating: 4,
                                    date: '2024-08-01T00:00:00+03:00',
                                    shopName:
                                        'Самбери 05(ул.Воронежская, 31, г. Хабаровск)',
                                },
                                {
                                    rating: 4,
                                    date: '2024-08-01T00:00:00+03:00',
                                    shopName:
                                        'Самбери 01(ул.Воронежская, 31, г. Хабаровск)',
                                },
                                {
                                    rating: 3,
                                    date: '2024-08-01T00:00:00+03:00',
                                    shopName:
                                        'Самбери 02(ул.Воронежская, 31, г. Хабаровск)',
                                },
                                {
                                    rating: 5,
                                    date: '2024-08-04T00:00:00+03:00',
                                    shopName:
                                        'Самбери 04(ул. Воронежская, 30, г. Хабаровск)',
                                },
                                {
                                    rating: 4,
                                    date: '2024-08-07T00:00:00+03:00',
                                    shopName:
                                        'Самбери 03(ул. Воронежская, 29, г. Хабаровск)',
                                },
                                {
                                    rating: 2,
                                    date: '2024-08-10T00:00:00+03:00',
                                    shopName:
                                        'Самбери 15(ул. Воронежская, 32, г. Хабаровск)',
                                },
                            ],
                        },
                        {
                            employeeName: 'Иванов Ольга Анатольевна',
                            employeeID: '113060d2-76f6-11ef-815a-005056911f21',
                            typeWorkName: 'Выкладка груза',
                            typeWorkID: 'd175f6fc-79f5-11ee-8152-005056911f21',
                            days: [
                                {
                                    rating: 4,
                                    date: '2024-08-02T00:00:00+03:00',
                                    shopName:
                                        'Самбери 05(ул.Воронежская, 31, г. Хабаровск)',
                                },
                                {
                                    rating: 5,
                                    date: '2024-08-04T00:00:00+03:00',
                                    shopName:
                                        'Самбери 04(ул. Воронежская, 30, г. Хабаровск)',
                                },
                                {
                                    rating: 4,
                                    date: '2024-08-07T00:00:00+03:00',
                                    shopName:
                                        'Самбери 03(ул. Воронежская, 29, г. Хабаровск)',
                                },
                                {
                                    rating: 2,
                                    date: '2024-08-10T00:00:00+03:00',
                                    shopName:
                                        'Самбери 15(ул. Воронежская, 32, г. Хабаровск)',
                                },
                            ],
                        },
                    ],
                },
                messages: ['ok'],
                resultCode: 0,
            }
            setReportResult(mockData.data)
            const requestData: IOutsourcingSheetCompletedRequest = {
                supplierCode: currentSupplier.id,
                dateFrom: dayjs(
                    formValues.period[0],
                    DateFormat.toStringDDDot
                ).format(),
                dateTo: dayjs(
                    formValues.period[1],
                    DateFormat.toStringDDDot
                ).format(),
                stores: formValues.checkStores ? formValues.checkStores : [],
                typeWorks: formValues.workTypes
                    ? formValues.workTypes
                    : [],
                employees: formValues.workEmployees
                    ? formValues.workEmployees
                    : [],
                separate: formValues.separate ? formValues.separate : false,
            }
            try {
                const res = await sheetCompletedReportWorkRaitingFetch(
                    requestData
                ).unwrap()
                // setReportResult(res.data)
                openNotification('success', 'Готово', 'Отчёт сформирован')
            } catch {}
            
        })
    }, [
        sheetCompletedReportWorkRaitingFetch,
        currentSupplier.id,
        form,
        stateCommon.availableStores.length,
    ])

    const printTemplate = useCallback(async (template: JSX.Element) => {
        printPage('Оценки качества работ', template)
    }, [])

    return (
        <>
            {user.currentSupplier.value && (
                <OutsourcingWorkRatingForm 
                    form={form}
                    workTypes={workTypesResponse}
                    generateReport={generateReport}
                    loading={loading || loadingWorkTypes}
                    stateCommon={stateCommon}
                    reportResult={reportResult}
                    employees={dataEmployees?.data.tableContent ? dataEmployees.data.tableContent : []}
                    supplier={currentSupplier.value}
                    printTemplate={printTemplate}/>
            )}
        </>
    )
}

export default OutsourcingReportWorkRatingContainer
