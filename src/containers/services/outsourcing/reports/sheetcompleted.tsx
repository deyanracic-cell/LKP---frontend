import { Form } from 'antd'
import { outsourcingApi } from 'api/outsourcing/api'
import {
    IOutsourcingSheetCompletedData,
    IOutsourcingSheetCompletedReport,
    IOutsourcingSheetCompletedRequest,
} from 'api/outsourcing/types'
import { OutsourcingSheetCompletedReportForm } from 'components/services/outsourcing/reports/sheetcompleted'
import dayjs from 'dayjs'
import { openNotification } from 'modules/common'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { DateFormat } from 'types'
// import { compile } from "@fileforge/react-print";
// import { printPage } from 'modules/print/utils'
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas'

const OutsourcingSheetCompletedReportContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    const { data: workTypesResponse, isFetching: loadingWorkTypes } =
        outsourcingApi.endpoints.getWorkTypes.useQuery()

    const [sheetCompletedReportPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.getSheetCompletedReport.useMutation()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const stateOutsourcingPeriod = useSelector(
        (state: IRootState) => state.outsourcing.period
    )
    const [reportResult, setReportResult] = useState(
        {
            dateFrom: new Date(),
            dateTo: new Date(),
            reports: [] as IOutsourcingSheetCompletedReport[]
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

    const reportTemplateRef = useRef(null)
    const input = reportTemplateRef.current
    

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
                const res = await sheetCompletedReportPerformFetch(
                    requestData
                ).unwrap()
                setReportResult(res.data)
                //@ts-ignore
                const canvas = await html2canvas(input)
                const imgData = canvas.toDataURL('image/png')
                const pdf = new jsPDF({
                    orientation: 'landscape',
                    format: 'a4'
                })
                const wight = pdf.internal.pageSize.getWidth()
                const height = canvas.height * wight / canvas.width
                pdf.addImage(imgData, 'PNG', 0, 0, wight, height)
                pdf.save('dociument.pdf')

            // const html = await compile(<OutsourcingSheetCompletedReportForm
            //     form={form}
            //     workTypes={workTypesResponse}
            //     generateReport={generateReport}
            //     loading={loading || loadingWorkTypes}
            //     stateCommon={stateCommon}
            //     reportResult={reportResult}
            //     supplier={currentSupplier.value}
            // />);

            // console.log('!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!',html)
            // printPage('',html)
            
                openNotification('success', 'Готово', 'Отчёт сформирован')
            } catch {}
        })
    }, [
        sheetCompletedReportPerformFetch,
        currentSupplier.id,
        form,
        stateCommon.availableStores.length,
    ])

    return (
        <>
            {user.currentSupplier.value && (
                <OutsourcingSheetCompletedReportForm
                    form={form}
                    workTypes={workTypesResponse}
                    generateReport={generateReport}
                    loading={loading || loadingWorkTypes}
                    stateCommon={stateCommon}
                    reportResult={reportResult}
                    supplier={currentSupplier.value}
                />
            )}
            <div ref={reportTemplateRef}>
            <OutsourcingSheetCompletedReportForm
                    form={form}
                    workTypes={workTypesResponse}
                    generateReport={generateReport}
                    loading={loading || loadingWorkTypes}
                    stateCommon={stateCommon}
                    reportResult={reportResult}
                    supplier={currentSupplier.value}
                />
            </div>
        </>
    )
}

export default OutsourcingSheetCompletedReportContainer
