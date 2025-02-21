/* eslint-disable */
import { Form } from "antd"
import { outsourcingApi } from "api/outsourcing/api"
import {
    IOutsourcingSheetCompletedRequest,
    IOutsourcingWorkRaitingData,
} from "api/outsourcing/types"
import { OutsourcingWorkRatingForm } from "components/services/outsourcing/reports/workrating"
import dayjs from "dayjs"
import { openNotification } from "modules/common"
import { printPage } from "modules/print/utils"
import { useCallback, useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { DateFormat } from "types"

const OutsourcingReportWorkRatingContainer: React.FC = () => {
    const [form] = Form.useForm()
    const user = useSelector((state: IRootState) => {
        return state.user
    })
    const currentSupplier = useSelector((state: IRootState) => {
        return state.user.currentSupplier
    })
    const stateCommon = useSelector((state: IRootState) => {
        return state.common
    })
    const stateOutsourcingPeriod = useSelector((state: IRootState) => {
        return state.outsourcing.period
    })
    const [reportResult, setReportResult] =
        useState<IOutsourcingWorkRaitingData>({
            dateFrom: new Date(),
            dateTo: new Date(),
            rows: [],
        })
    console.log("reportResult", reportResult)
    const { data: workTypesResponse, isFetching: loadingWorkTypes } =
        outsourcingApi.endpoints.getWorkTypes.useQuery()
    const [sheetCompletedReportWorkRaitingFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.getSheetWorkRaitingReport.useMutation()
    const { data: dataEmployees, isFetching: loadingEmployees } =
        outsourcingApi.endpoints.getOtsourcingEmployees.useQuery({
            supplierCode: currentSupplier.id,
            stores: "",
        })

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
            // моковые данные, как будет готов запрос изменить
            // const mockData = {
            //     data: {
            //         dateFrom: dayjs('2024-11-26T04:53:46.669Z').toDate(),
            //         dateTo: dayjs('2024-12-26T04:53:46.669Z').toDate(),
            //         rows: [
            //             {
            //                 employeeName: 'Яковлева Ольга Анатольевна',
            //                 employeeID: '113060d1-76f6-11ef-815a-005056911f21',
            //                 typeWorkName: 'Выкладка товара',
            //                 typeWorkID: 'd175f6fc-79f5-11ee-8152-005056911f21',
            //                 days: [
            //                     {
            //                         rating: 4,
            //                         date: '2024-12-26T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 05(ул.Воронежская, 31, г. Хабаровск)',
            //                     },
            //                     {
            //                         rating: 4,
            //                         date: '2024-12-25T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 01(ул.Воронежская, 31, г. Хабаровск)',
            //                     },
            //                     {
            //                         rating: 3,
            //                         date: '2024-12-26T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 02(ул.Воронежская, 31, г. Хабаровск)',
            //                     },
            //                     {
            //                         rating: 5,
            //                         date: '2024-12-26T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 04(ул. Воронежская, 30, г. Хабаровск)',
            //                     },
            //                     {
            //                         rating: 4,
            //                         date: '2024-12-25T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 03(ул. Воронежская, 29, г. Хабаровск)',
            //                     },
            //                     {
            //                         rating: 2,
            //                         date: '2024-12-26T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 15(ул. Воронежская, 32, г. Хабаровск)',
            //                     },
            //                 ],
            //             },
            //             {
            //                 employeeName: 'Иванов Ольга Анатольевна',
            //                 employeeID: '113060d2-76f6-11ef-815a-005056911f21',
            //                 typeWorkName: 'Выкладка груза',
            //                 typeWorkID: 'd175f6fc-79f5-11ee-8152-005056911f21',
            //                 days: [
            //                     {
            //                         rating: 4,
            //                         date: '2024-12-24T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 05(ул.Воронежская, 31, г. Хабаровск)',
            //                     },
            //                     {
            //                         rating: 5,
            //                         date: '2024-12-22T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 04(ул. Воронежская, 30, г. Хабаровск)',
            //                     },
            //                     {
            //                         rating: 4,
            //                         date: '2024-12-24T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 03(ул. Воронежская, 29, г. Хабаровск)',
            //                     },
            //                     {
            //                         rating: 2,
            //                         date: '2024-12-26T04:53:46.669Z',
            //                         shopName:
            //                             'Самбери 15(ул. Воронежская, 32, г. Хабаровск)',
            //                     },
            //                 ],
            //             },
            //         ],
            //     },
            //     messages: ['ok'],
            //     resultCode: 0,
            // }
            // setReportResult(mockData.data)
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
                typeWorks: formValues.workTypes ? formValues.workTypes : [],
                employees: formValues.workEmployees
                    ? formValues.workEmployees
                    : [],
                separate: formValues.separate ? formValues.separate : false,
            }
            try {
                const res =
                    await sheetCompletedReportWorkRaitingFetch(
                        requestData
                    ).unwrap()
                setReportResult(res.data)
                openNotification("success", "Готово", "Отчёт сформирован")
            } catch {}
        })
    }, [sheetCompletedReportWorkRaitingFetch, currentSupplier.id, form])

    const printTemplate = useCallback(async (template: JSX.Element) => {
        printPage("Оценки качества работ", template)
    }, [])

    return (
        <>
            {user.currentSupplier.value && (
                <OutsourcingWorkRatingForm
                    form={form}
                    workTypes={workTypesResponse}
                    generateReport={generateReport}
                    loading={loading || loadingWorkTypes || loadingEmployees}
                    stateCommon={stateCommon}
                    reportResult={reportResult}
                    employees={
                        dataEmployees?.data.tableContent
                            ? dataEmployees.data.tableContent
                            : []
                    }
                    supplier={currentSupplier.value}
                    printTemplate={printTemplate}
                />
            )}
        </>
    )
}

export default OutsourcingReportWorkRatingContainer
