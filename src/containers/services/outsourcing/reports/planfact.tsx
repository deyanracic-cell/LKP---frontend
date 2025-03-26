/* eslint-disable */

import { Form } from "antd"
import { outsourcingApi } from "api/outsourcing/api"
import {
    IOutsourcingPlanFactData,
    IOutsourcingPlanFactRequest,
} from "api/outsourcing/types"
import { OutsourcingPlanFactReportForm } from "components/services/outsourcing/reports/planfact"
import dayjs from "dayjs"
import { openNotification } from "modules/common"
import { printPage } from "modules/print/utils"
import { useCallback, useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { DateFormat } from "types"

const OutsourcingPlanFactReportContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    const { data: workTypesResponse, isFetching: loadingWorkTypes } =
        outsourcingApi.endpoints.getWorkTypes.useQuery()

    const [planFactReportPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.getPlanFactReport.useMutation()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const stateOutsourcingPeriod = useSelector(
        (state: IRootState) => state.outsourcing.period
    )
    const [reportResult, setReportResult] = useState(
        {} as IOutsourcingPlanFactData
    )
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
            const requestData: IOutsourcingPlanFactRequest = {
                supplierCode: currentSupplier.id,
                dateFrom: dayjs(
                    formValues.period[0],
                    DateFormat.toStringDDDot
                ).format("YYYY-MM-DDTHH:mm:ss"),
                dateTo: dayjs(
                    formValues.period[1],
                    DateFormat.toStringDDDot
                ).format("YYYY-MM-DDTHH:mm:ss"),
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
                cities: formValues.cities
                    ? formValues.cities.map((guid: string) => ({
                          city: guid,
                      }))
                    : [],
                directions: formValues.directions
                    ? formValues.directions.map((guid: string) => ({
                          direction: guid,
                      }))
                    : [],
            }
            try {
                const res =
                    await planFactReportPerformFetch(requestData).unwrap()
                setReportResult(res.data)
                openNotification("success", "Готово", "Отчёт сформирован")
            } catch {}
        })
    }, [
        planFactReportPerformFetch,
        currentSupplier.id,
        form,
        stateCommon.availableStores.length,
    ])

    const printTemplate = useCallback(async (template: JSX.Element) => {
        printPage("План-факт (расхождения)", template)
    }, [])

    return (
        <>
            {user.currentSupplier.value && (
                <OutsourcingPlanFactReportForm
                    form={form}
                    workTypes={workTypesResponse}
                    generateReport={generateReport}
                    loading={loading || loadingWorkTypes}
                    stateCommon={stateCommon}
                    reportResult={reportResult}
                    supplier={currentSupplier.value}
                    printTemplate={printTemplate}
                />
            )}
        </>
    )
}

export default OutsourcingPlanFactReportContainer
