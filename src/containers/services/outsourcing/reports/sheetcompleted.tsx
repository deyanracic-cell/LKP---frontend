import { Form } from 'antd'
import { outsourcingApi } from 'api/outsourcing/api'
import { IOutsourcingSheetCompletedRequest } from 'api/outsourcing/types'
import { OutsourcingSheetCompletedReportForm } from 'components/services/outsourcing/report/sheetcompleted'
import dayjs from 'dayjs'
import { openNotification } from 'modules/common'
import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { DateFormat } from 'types'

const OutsourcingSheetCompletedReportContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    const [sheetCompletedReportPerformFetch] =
        outsourcingApi.endpoints.getOtsourcingSheetCompletedReport.useMutation()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
        );
    const [form] = Form.useForm();


    /*
    export interface IOutsourcingSheetCompletedRequest {
    supplierCode: string
    separate: number
    dateFrom: Date
    dateTo: Date
    stores: IOutsourcingStore[]
    typeWorks: IOutsourcingTypeWorks[]
    employees: IOutsourcingEmployees[]
    }
    */

    const generateReport = useCallback(async () => {
        form.validateFields().then(async (formValues) => {
            const requestData: IOutsourcingSheetCompletedRequest = {
                supplierCode: currentSupplier.id,
                dateFrom: dayjs(
                    formValues.dateFrom,
                    DateFormat.toStringDDDot
                ).format(),
                dateTo: dayjs(
                    formValues.dateFromTo,
                    DateFormat.toStringDDDot
                ).format(),
                stores:
                    stateCommon.checkStores.length !==
                    stateCommon.availableStores.length
                        ? stateCommon.checkStores
                              .map((param) => param.id)
                              .join(',')
                        : 'None',
                store: props.addRowRecord.shopId,
                direction: props.addRowRecord.directionId,
                typeWork: props.addRowRecord.typeWorkId,
                guidStringTask: props.addRowRecord.guidStringTask,
                data: formValues.employees.map(
                    (f: { employee: string; date: [Dayjs, Dayjs] }) => ({
                        employee: f.employee,
                        dateFrom: f.date[0].format(),
                        dateTo: f.date[1].format(),
                        // guidStringTask: f.
                    })
                ),
            }
            try {
                await sheetCompletedReportPerformFetch(requestData).unwrap()
                openNotification('success', 'Готово', 'Отчёт сформирован')
            } catch {}
        })
    }, [
        applicationRowAddPerformFetch,
        close,
        currentSupplier.id,
        form,
        props.addRowRecord.directionId,
        props.addRowRecord.guidStringTask,
        props.addRowRecord.shopId,
        props.addRowRecord.typeWorkId,
        stateCommon.availableStores.length,
        stateCommon.checkStores,
        stateOutsourcing.period.endDate,
        stateOutsourcing.period.startDate,
    ])

    return (
        <>
            {user.currentSupplier.value && (
                <OutsourcingSheetCompletedReportForm />
            )}
        </>
    )
}

export default OutsourcingSheetCompletedReportContainer
