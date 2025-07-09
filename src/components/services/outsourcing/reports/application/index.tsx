import { useEffect, useState } from "react"
import dayjs, { Dayjs } from "dayjs"
import { Form, Spin } from "antd"
import { outsourcingApi } from "api/outsourcing/api"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { DateFormat, IOutsourcingApplicationReportForm } from "types"
import { openNotification } from "modules/common"
import { outsourcingActions } from "redux/actions"
import { IOutsourcingApplicationsTableRow } from "api/outsourcing/types"
import { useAppDispatch } from "redux/store"
import OutsourcingApplicationReportBody from "./body"
import { OutsourcingApplicationReportHeader } from "./header"
import {
    getApplicationEmployees,
    getGroupEmployeesByDateAndTask,
} from "../../utils"

export interface IApplicationsData {
    period: Dayjs[]
    stores: string[]
    tableData: IOutsourcingApplicationsTableRow[]
}

const OutsourcingApplicationForm = () => {
    const dispatch = useAppDispatch()
    const [form] = Form.useForm<IOutsourcingApplicationReportForm>()
    const [applicationsData, setApplicationsData] = useState<IApplicationsData>(
        {} as IApplicationsData
    )
    const currentSupplier = useSelector((state: IRootState) => {
        return state.user.currentSupplier
    })
    const stateOutsourcingPeriod = useSelector((state: IRootState) => {
        return state.outsourcing.period
    })

    useEffect(() => {
        const period = [
            dayjs(stateOutsourcingPeriod.startDate, DateFormat.toStringDD),
            dayjs(stateOutsourcingPeriod.endDate, DateFormat.toStringDD),
        ]
        form.setFieldsValue({ period })
        setApplicationsData((prevState) => ({ ...prevState, period }))
    }, [stateOutsourcingPeriod])

    const { data: workTypes, isLoading: isLoadingWorkTypes } =
        outsourcingApi.endpoints.getWorkTypes.useQuery()

    const [
        getApplications,
        { data: applicationList, isFetching: isFetchingApplication },
    ] = outsourcingApi.endpoints.getOtsourcingApplications.useLazyQuery()

    const getTableContentFiltered = (
        tableContent: IOutsourcingApplicationsTableRow[]
    ) => {
        const selectedWorkTypes = form.getFieldValue("workTypes")

        if (selectedWorkTypes?.length > 0) {
            return tableContent.filter((data) =>
                selectedWorkTypes.includes(data.typeWorkId)
            )
        }

        return tableContent
    }

    useEffect(() => {
        if (!isFetchingApplication && applicationList) {
            const dataApplicationFiltered = getTableContentFiltered(
                applicationList.data.tableContent
            )
            dispatch(
                outsourcingActions.setApplicationEmployees(
                    getApplicationEmployees(dataApplicationFiltered)
                )
            )
            dispatch(
                outsourcingActions.setApplicationEmployeesByDate(
                    getGroupEmployeesByDateAndTask(dataApplicationFiltered)
                )
            )
            setApplicationsData((prevState) => ({
                ...prevState,
                tableData: dataApplicationFiltered,
            }))
        }
    }, [applicationList, isFetchingApplication])

    const generateReport = () => {
        form.validateFields().then(async (formValues) => {
            const { period, checkStores } = formValues

            const requestData = {
                supplierCode: currentSupplier.id,
                dateFrom: dayjs(period[0], DateFormat.toStringDDDot).format(),
                dateTo: dayjs(period[1], DateFormat.toStringDDDot).format(),
                stores:
                    checkStores && checkStores?.length > 0
                        ? checkStores.join(",")
                        : "None",
            }

            try {
                await getApplications(requestData)
                openNotification("success", "Готово", "Отчёт сформирован")
                setApplicationsData((prevState) => ({
                    ...prevState,
                    period,
                    stores: checkStores || [],
                }))
            } catch (error) {
                openNotification("error", "Ошибка", `${error}`)
            }
        })
    }

    return (
        <div id="application-content">
            <Spin
                size="large"
                spinning={isLoadingWorkTypes || isFetchingApplication}
            >
                <Form
                    form={form}
                    layout="horizontal"
                    size="small"
                    labelCol={{ span: 6 }}
                    wrapperCol={{ span: 18 }}
                >
                    <OutsourcingApplicationReportHeader
                        form={form}
                        isDisabled={isLoadingWorkTypes || isFetchingApplication}
                        workTypes={workTypes || []}
                        generateReport={generateReport}
                    />
                    <OutsourcingApplicationReportBody data={applicationsData} />
                </Form>
            </Spin>
        </div>
    )
}

export default OutsourcingApplicationForm
