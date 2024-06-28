import { Form } from 'antd'
import { outsourcingApi } from 'api/outsourcing/api'
import { IOutsourcingSheetCompletedRequest } from 'api/outsourcing/types'
import { OutsourcingSheetCompletedReportForm } from 'components/services/outsourcing/report/sheetcompleted'
import dayjs from 'dayjs'
import { openNotification } from 'modules/common'
import { useCallback, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { DateFormat, IAvailableStores } from 'types'

const OutsourcingSheetCompletedReportContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    const [sheetCompletedReportPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.getOtsourcingSheetCompletedReport.useMutation()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const [formatsParamsValue, setFormatsParamsValue] = useState(
        stateCommon.availableFormats.map((param) => param.id)
    )
    const stateOutsourcingPeriod = useSelector(
        (state: IRootState) => state.outsourcing.period
    )
    const [newChkStores, setCheckStoresValue] = useState([''])
    const [newStartDate, setNewStartDate] = useState('')
    const [newEndDate, setNewEndDate] = useState('')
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
                        ? formValues.checkStores.map(
                              (param: string) => ({
                                  store: param,
                              })
                          )
                        : [],
                typeWorks: formValues.formats
                    ? formValues.formats.map((f: { typeWorkId: string }) => ({
                          typeWork: f.typeWorkId,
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
                await sheetCompletedReportPerformFetch(requestData).unwrap()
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
                    generateReport={generateReport}
                    loading={loading}
                    stateCommon={stateCommon}
                    formatsParamsValue={formatsParamsValue}
                    setFormatsParamsValue={setFormatsParamsValue}
                    // setCheckStoresValue={setCheckStoresValue}
                    // datePickerOnChangeHandler={datePickerOnChangeHandler}
                />
            )}
        </>
    )
}

export default OutsourcingSheetCompletedReportContainer
