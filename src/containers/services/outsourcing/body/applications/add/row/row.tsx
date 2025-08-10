import {
    Dispatch,
    FC,
    SetStateAction,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react"
import { Form } from "antd"
import { useSelector } from "react-redux"
import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"
import { IRootState } from "redux/reducers/state"
import { outsourcingApi } from "api/outsourcing/api"
import {
    IOutsourcingApplicationAddRowEmployeesRequest,
    IOutsourcingApplicationAddRowRequest,
    IOutsourcingApplicationsTableRow,
    IOutsourcingEmployeesTableRow,
} from "api/outsourcing/types"
import { openNotification } from "modules/common"
import { DateFormat } from "types"
import { OutsourcingApplicationRowAdd } from "./row/rowAdd"
// подключаем плагины
dayjs.extend(utc)
dayjs.extend(timezone)

interface IOutsourcingApplicationRowAddContainerProps {
    visible: boolean
    setVisible: Dispatch<SetStateAction<boolean>>
    addRowRecord: IOutsourcingApplicationsTableRow
    refreshTableApplications: () => void
}

export const OutsourcingApplicationRowAddContainer: FC<
    IOutsourcingApplicationRowAddContainerProps
> = ({ addRowRecord, visible, setVisible, refreshTableApplications }) => {
    const stateOutsourcingPeriod = useSelector(
        (state: IRootState) => state.outsourcing.period
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [form] = Form.useForm()
    const [filteredListEmployees, setFilteredListEmployees] = useState<
        IOutsourcingEmployeesTableRow[]
    >([])
    const [employeesDataRowRequest, setEmployeesDataRowRequest] = useState<
        IOutsourcingApplicationAddRowEmployeesRequest[]
    >([])
    const [isDisabledBtnSendEmployees, setIsDisabledBtnSendEmployees] =
        useState(true)

    const {
        data: dataEmployees,
        refetch: refreshTableEmployees,
        isFetching: isFetchingEmployees,
    } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
        {
            supplierCode: currentSupplier.id,
            stores: addRowRecord.shopId,
        },
        { skip: !visible && !addRowRecord }
    )

    const [
        applicationRowAddPerformFetch,
        { isLoading: isLoadingAddApplicationRow },
    ] = outsourcingApi.endpoints.addOtsourcingApplicationRow.useMutation()

    const filteredEmployees = useMemo(() => {
        return (
            dataEmployees?.data?.tableContent.filter(
                (employee) => employee.statusName === "VERIFICATION_PASSED"
            ) || []
        )
    }, [dataEmployees])

    // если имеются изменения по назначениям - разрешаем отправить, иначе смысла отправлять запрос нет
    useEffect(() => {
        setIsDisabledBtnSendEmployees(employeesDataRowRequest.length <= 0)
    }, [employeesDataRowRequest])

    useEffect(() => {
        setFilteredListEmployees(filteredEmployees)
    }, [filteredEmployees])

    useEffect(() => {
        if (visible) {
            refreshTableEmployees()
        }
    }, [visible, refreshTableEmployees])

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(stateOutsourcingPeriod.startDate, DateFormat.toStringDD),
                dayjs(stateOutsourcingPeriod.endDate, DateFormat.toStringDD),
            ],
        })
    }, [stateOutsourcingPeriod])

    const addEmployeeRequest = (
        empList: IOutsourcingApplicationAddRowEmployeesRequest[]
    ) => {
        if (empList.length < 0) {
            return
        }

        let updatedEmployeesTaskList: IOutsourcingApplicationAddRowEmployeesRequest[] =
            structuredClone(employeesDataRowRequest || [])

        empList.forEach((emp) => {
            const existingEmployeeIndex = updatedEmployeesTaskList.findIndex(
                (t) =>
                    t.employee === emp.employee &&
                    t.dateFrom === emp.dateFrom &&
                    t.dateTo === emp.dateTo
                // t.guidStringTask === emp.guidStringTask
            )

            if (existingEmployeeIndex !== -1) {
                // если сотрудник уже есть в списке, обновляем его статус на deleted: false
                updatedEmployeesTaskList = updatedEmployeesTaskList.map(
                    (e, index) =>
                        index === existingEmployeeIndex
                            ? { ...e, deleted: false }
                            : e
                )
            } else {
                // если сотрудника нет в списке, добавляем его
                updatedEmployeesTaskList = [
                    ...updatedEmployeesTaskList,
                    { ...emp, deleted: false },
                ]
            }
        })

        setEmployeesDataRowRequest(updatedEmployeesTaskList)
    }

    const deleteEmployeeInEntireRow = (
        empList: IOutsourcingApplicationAddRowEmployeesRequest[]
    ) => {
        if (!empList || empList.length === 0) {
            return
        }

        let updatedEmployeesTaskList: IOutsourcingApplicationAddRowEmployeesRequest[] =
            structuredClone(employeesDataRowRequest || [])

        empList.forEach((emp) => {
            const existingEmployeeIndex = updatedEmployeesTaskList.findIndex(
                (t) =>
                    t.employee === emp.employee &&
                    t.dateFrom === emp.dateFrom &&
                    t.dateTo === emp.dateTo
            )

            if (existingEmployeeIndex !== -1) {
                updatedEmployeesTaskList = updatedEmployeesTaskList.map(
                    (e, index) =>
                        index === existingEmployeeIndex
                            ? { ...e, deleted: true }
                            : e
                )
            } else {
                updatedEmployeesTaskList = [
                    ...updatedEmployeesTaskList,
                    { ...emp, deleted: true },
                ]
            }
        })

        setEmployeesDataRowRequest(updatedEmployeesTaskList)
    }

    const deleteEmployeeRequest = (
        emp: IOutsourcingApplicationAddRowEmployeesRequest
    ) => {
        const existingEmployeeIndex = employeesDataRowRequest.findIndex(
            (t) =>
                t.employee === emp.employee &&
                t.dateFrom === emp.dateFrom &&
                t.dateTo === emp.dateTo
        )

        let updatedEmployeesTaskList

        if (existingEmployeeIndex !== -1) {
            // если сотрудник уже есть в списке, обновляем его статус на deleted: true
            updatedEmployeesTaskList = employeesDataRowRequest.map(
                (e, index) =>
                    index === existingEmployeeIndex
                        ? { ...e, deleted: true }
                        : e
            )
        } else {
            // если сотрудника нет в списке, добавляем его с deleted: true
            updatedEmployeesTaskList = [
                ...employeesDataRowRequest,
                { ...emp, deleted: true },
            ]
        }

        setEmployeesDataRowRequest(updatedEmployeesTaskList)
    }

    const close = () => {
        form.resetFields(["employees"])
        setEmployeesDataRowRequest([])
        setVisible(false)
    }

    const applyParameters = useCallback(async () => {
        form.validateFields().then(async () => {
            const requestData: IOutsourcingApplicationAddRowRequest = {
                supplierCode: currentSupplier.id,
                // харкожим - без таких преобразований в 1с не умеют работать с датой
                dateFrom: dayjs
                    .tz(stateOutsourcingPeriod.startDate, "Etc/GMT-10") // устанавливаем часово пояс
                    .startOf("day") // сбрасываем время на 00:00:00
                    .format(), // преобразуем в строку
                dateTo: dayjs(stateOutsourcingPeriod.endDate, "DD.MM.YYYY") // Парсим дату
                    .tz("Etc/GMT-10") // Применяем временную зону (UTC+10)
                    .startOf("day") // Устанавливаем время на 00:00:00
                    .format(), // Форматируем в строку ISO 8601
                stores:
                    stateCommon.checkStores.length !==
                    stateCommon.availableStores.length
                        ? stateCommon.checkStores
                              .map((param) => param.id)
                              .join(",")
                        : "None",
                store: addRowRecord.shopId,
                direction: addRowRecord.directionId,
                typeWork: addRowRecord.typeWorkId,
                guidStringTask: addRowRecord.guidStringTask,
                employees: employeesDataRowRequest,
            }
            try {
                await applicationRowAddPerformFetch(requestData).unwrap()
                openNotification("success", "Готово", "Заявка добавлена")
                refreshTableApplications()
                close()
            } catch (error) {
                openNotification("error", "Ошибка", `${error}`)
            }
        })
    }, [
        applicationRowAddPerformFetch,
        close,
        currentSupplier.id,
        form,
        addRowRecord.directionId,
        addRowRecord.guidStringTask,
        addRowRecord.shopId,
        addRowRecord.typeWorkId,
        stateCommon.availableStores.length,
        stateCommon.checkStores,
        stateOutsourcingPeriod.endDate,
        stateOutsourcingPeriod.startDate,
        employeesDataRowRequest,
    ])

    return (
        <OutsourcingApplicationRowAdd
            startDate={stateOutsourcingPeriod.startDate}
            endDate={stateOutsourcingPeriod.endDate}
            visible={visible}
            isLoading={isFetchingEmployees || isLoadingAddApplicationRow}
            applyParameters={applyParameters}
            close={close}
            form={form}
            listEmployees={dataEmployees ? filteredListEmployees : []}
            addRowRecord={addRowRecord}
            isDisabledBtnSendEmployees={isDisabledBtnSendEmployees}
            addEmployeeRequest={addEmployeeRequest}
            deleteEmployeeRequest={deleteEmployeeRequest}
            deleteEmployeeInEntireRow={deleteEmployeeInEntireRow}
        />
    )
}
