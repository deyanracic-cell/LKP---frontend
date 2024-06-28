import { Form } from 'antd'
import { outsourcingApi } from 'api/outsourcing/api'
import { IOutsourcingSheetCompletedRequest } from 'api/outsourcing/types'
import { OutsourcingSheetCompletedReportForm } from 'components/services/outsourcing/report/sheetcompleted'
import dayjs from 'dayjs'
import { openNotification } from 'modules/common'
import { useCallback, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { DateFormat, IAvailableStores } from 'types'

const OutsourcingSheetCompletedReportContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    const [sheetCompletedReportPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.getOtsourcingSheetCompletedReport.useMutation()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
        );
    const stateCommon = useSelector((state: IRootState) => state.common);
    const [formatsParamsValue, setFormatsParamsValue] = useState(
        stateCommon.availableFormats.map((param) => param.id)
      );
    const [newChkStores, setCheckStoresValue] = useState([""]);

    const [form] = Form.useForm();

    const generateReport = useCallback(async () => {
        form.validateFields().then(async (formValues) => {
            const requestData: IOutsourcingSheetCompletedRequest = {
                supplierCode: currentSupplier.id,
                dateFrom: dayjs(
                    formValues.dateFrom,
                    DateFormat.toStringDDDot
                ).format(),
                dateTo: dayjs(
                    formValues.dateTo,
                    DateFormat.toStringDDDot
                ).format(),
                stores:
                    formValues.checkStores.length !==
                    stateCommon.availableStores.length
                        ? formValues.checkStores
                              .map((param: IAvailableStores) => ({
                                store: param.id
                            }))
                        : 'None',
                typeWorks: formValues.typeWorks.map(
                    (f: { typeWorkId: string}) => ({
                        typeWork: f.typeWorkId,
                    })
                ),
                employees: formValues.employees.map(
                    (f: { employeeId: string}) => ({
                        employee: f.employeeId,
                    })
                ),
                separate: formValues.separate,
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
                setCheckStoresValue={setCheckStoresValue}
                />
            )}
        </>
    )
}

export default OutsourcingSheetCompletedReportContainer
