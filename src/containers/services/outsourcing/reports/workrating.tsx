import { Form } from 'antd'
import { outsourcingApi } from 'api/outsourcing/api'
import {
    IOutsourcingSheetCompletedReport,
    IOutsourcingSheetCompletedRequest,
    IOutsourcingSheetWorkRaitingReportRow,
    IOutsourcingWorkRaitingData,
} from 'api/outsourcing/types'
import { OutsourcingSheetCompletedReportForm } from 'components/services/outsourcing/reports/sheetcompleted'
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
                stores:
                    formValues.checkStores &&
                    formValues.checkStores.length !==
                        stateCommon.availableStores.length
                        ? formValues.checkStores.map((param: string) => ({
                              store: param,
                          }))
                        : [],
                typeWorks: formValues.workTypes
                    ? formValues.workTypes.map((guid: string) => ({
                          typeWork: guid,
                      }))
                    : [],
                employees: formValues.employees
                    ? formValues.employees.map((f: { employeeId: string }) => ({
                          employee: f.employeeId,
                      }))
                    : [],
                separate: formValues.separate ? formValues.separate : false,
            }
            try {
                const res = await sheetCompletedReportWorkRaitingFetch(
                    requestData
                ).unwrap()
                setReportResult(res.data)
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
                // <OutsourcingSheetCompletedReportForm
                //     form={form}
                //     workTypes={workTypesResponse}
                //     generateReport={generateReport}
                //     loading={loading || loadingWorkTypes}
                //     stateCommon={stateCommon}
                //     reportResult={reportResult}
                //     supplier={currentSupplier.value}
                //     printTemplate={printTemplate}
                // />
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
