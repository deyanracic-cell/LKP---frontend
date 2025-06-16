import { useCallback, useEffect } from "react"
import { useSelector } from "react-redux"
import dayjs from "dayjs"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { outsourcingApi } from "api/outsourcing/api"
import {
    IOutsourcingApplicationsByDate,
    IOutsourcingEmployeesTableRow,
} from "api/outsourcing/types"
import { outsourcingActions } from "redux/actions"
import { OutsourcingEmployeesComponent } from "components/services/outsourcing/body/employees"
import { openNotification } from "modules/common"

export const OutsourcingEmployeesContainer = () => {
    const dispatch = useAppDispatch()
    const stateOutsourcing = useSelector((state: IRootState) => {
        return state.outsourcing
    })
    const stateCommon = useSelector((state: IRootState) => {
        return state.common
    })
    const currentSupplier = useSelector((state: IRootState) => {
        return state.user.currentSupplier
    })

    const [employeeDeletePerformFetch] =
        outsourcingApi.endpoints.deleteOtsourcingEmployee.useMutation()

    const {
        data: dataApi,
        refetch: refreshTableEmployees,
        isFetching: loadingEmployees,
    } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery({
        supplierCode: currentSupplier.id,
        stores:
            stateCommon.checkStores.length !==
            stateCommon.availableStores.length
                ? stateCommon.checkStores
                      .map((param) => {
                          return param.id
                      })
                      .join(",")
                : "None",
    })

    useEffect(() => {
        if (stateOutsourcing.reloadEmployees) {
            refreshTableEmployees()
            dispatch(outsourcingActions.setReloadEmployees(false))
        }
    }, [stateOutsourcing.reloadEmployees])

    const checkEmployeeAppointed = useCallback(
        (record: IOutsourcingEmployeesTableRow): boolean => {
            let isAppointed = false
            const currentDate = dayjs().format("YYYY-MM-DD")
            const filteredData: {
                [key: string]: IOutsourcingApplicationsByDate[]
            } = {}

            Object.keys(stateOutsourcing.applicationEmpoyeesByDate).forEach(
                (dateKey) => {
                    if (dayjs(dateKey).isSameOrAfter(currentDate)) {
                        filteredData[dateKey] =
                            stateOutsourcing.applicationEmpoyeesByDate[dateKey]
                    }
                }
            )

            Object.keys(filteredData).forEach((dateKey) => {
                filteredData[dateKey].forEach((application) => {
                    if (application.guidEmployee === record.employeeGuid) {
                        isAppointed = true
                    }
                })
            })

            return isAppointed
        },
        [stateOutsourcing.applicationEmpoyeesByDate]
    )

    const deleteEmployee = useCallback(
        async (record: IOutsourcingEmployeesTableRow) => {
            const isAppointed = checkEmployeeAppointed(record) // проверяем назначен ли сотрудник с текущей даты

            if (!isAppointed) {
                try {
                    dispatch(outsourcingActions.loading(true))

                    await employeeDeletePerformFetch({
                        supplierCode: currentSupplier.id,
                        stores:
                            stateCommon.checkStores.length !==
                            stateCommon.availableStores.length
                                ? stateCommon.checkStores
                                      .map((param) => {
                                          return param.id
                                      })
                                      .join(",")
                                : "None",
                        employeeGuid: record.employeeGuid,
                    }).unwrap()
                    openNotification(
                        "success",
                        "Готово",
                        `Сотрудник ${record.employee} деактивирован`
                    )
                } finally {
                    dispatch(outsourcingActions.loading(false))
                }
            } else {
                openNotification(
                    "info",
                    "Нельзя удалить",
                    `Сотрудник ${record.employee} назначен на заявку`
                )
            }
        },
        [
            currentSupplier.id,
            dispatch,
            employeeDeletePerformFetch,
            stateCommon.availableStores.length,
            stateCommon.checkStores,
        ]
    )

    const editEmployee = useCallback(
        async (employeeGuid: string) => {
            try {
                dispatch(
                    outsourcingActions.setCurrentEmployeeGuidUpdate(
                        employeeGuid
                    )
                )
                dispatch(outsourcingActions.loading(true))
                dispatch(outsourcingActions.setViewEditEmployee(true))
            } finally {
                dispatch(outsourcingActions.loading(false))
            }
        },
        [currentSupplier.id, dispatch, employeeDeletePerformFetch]
    )
    return (
        <OutsourcingEmployeesComponent
            tableContent={dataApi?.data?.tableContent ?? []}
            loading={loadingEmployees}
            filterListCity={dataApi?.data?.city ?? []}
            deleteEmployee={deleteEmployee}
            editEmployee={editEmployee}
        />
    )
}
