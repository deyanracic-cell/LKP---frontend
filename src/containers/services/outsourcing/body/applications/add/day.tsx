/* eslint-disable */

import { useCallback, useEffect, useMemo, useState } from "react"
import { Form } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { outsourcingApi } from "api/outsourcing/api"
import {
    IOutsourcingAddDayEmployeeTableRow,
    IOutsourcingApplicationAddDayRequest,
    IOutsourcingEmployeesTableRow,
} from "api/outsourcing/types"
import { openNotification } from "modules/common"
import { IOutsourcingApplicationDayAddContainerProps } from "types"
import dayjs from "dayjs"
import { OutsourcingApplicationDayAddComponent } from "components/services/outsourcing/body/applications/add/day"
import { OutsourcingBreakTimePeriodComponent } from "components/services/outsourcing/body/applications/add/breakTimePeriod"
import { EMPLOYEE_DELETION_ID } from "const/constants"
import { checkTimeCrossing } from "modules/utils"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"

// подключаем плагины
dayjs.extend(utc)
dayjs.extend(timezone)

export const OutsourcingApplicationDayAddContainer: React.FC<
    IOutsourcingApplicationDayAddContainerProps
> = (props) => {
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [filteredListEmployees, setFilteredListEmployees] = useState<
        IOutsourcingEmployeesTableRow[]
    >([])
    const [tableEmployees, setTableEmployees] = useState(
        [] as IOutsourcingAddDayEmployeeTableRow[]
    )
    const [visibleBreakTimePeriod, setVisibleBreakTimePeriod] = useState(false)
    const [loadingBreakTimePeriod, setLoadingBreakTimePeriod] = useState(false)
    const [applicationDayAddPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.addOtsourcingApplicationDay.useMutation()

    const [form] = Form.useForm()
    const [formBreakTimePeriod] = Form.useForm()

    const getHours = (
        tableEmployees: IOutsourcingAddDayEmployeeTableRow[],
        fact: boolean
    ): number => {
        return tableEmployees.reduce((totalMinutes, employee) => {
            if (
                (employee.employeeGuid || !fact) &&
                employee.timeEnd &&
                employee.timeStart
            ) {
                const startTime = dayjs(employee.timeStart, "HH:mm")
                const endTime = dayjs(employee.timeEnd, "HH:mm")

                let diffMinutes
                if (endTime.isAfter(startTime)) {
                    diffMinutes = endTime.diff(startTime, "minutes")
                } else {
                    const midnight = dayjs("24:00", "HH:mm")
                    diffMinutes =
                        midnight.diff(startTime, "minutes") +
                        endTime.diff(dayjs("00:00", "HH:mm"), "minutes")
                }
                totalMinutes += diffMinutes
            }
            return totalMinutes
        }, 0)
    }

    const formatHoursAndMinutes = (totalMinutes: number): string => {
        let hours = Math.floor(totalMinutes / 60)
        let minutes = totalMinutes % 60

        while (minutes >= 60) {
            hours += 1
            minutes = minutes - 60
        }

        return `${hours} ч. ${minutes < 10 ? "0" : ""}${minutes} мин.`
    }

    const getHoursPlan = (
        tableEmployees: IOutsourcingAddDayEmployeeTableRow[]
    ) => {
        return formatHoursAndMinutes(getHours(tableEmployees, false))
    }

    const getHoursFact = (
        tableEmployees: IOutsourcingAddDayEmployeeTableRow[]
    ) => {
        return formatHoursAndMinutes(getHours(tableEmployees, true))
    }
    const {
        data: listSelectEmployees,
        refetch: refreshTableEmployees,
        isFetching: loadingListSelectEmployees,
    } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
        {
            supplierCode: currentSupplier.id,
            stores: props.addDayRecord?.shopId,
        },
        { skip: !props.visible && !props.addDayRecord }
        // { skip: !props.visible && !props.addDayRecord.record }
    )

    const filteredEmployees = useMemo(() => {
        return (
            listSelectEmployees?.data?.tableContent.filter(
                (employee) => employee.statusName === "VERIFICATION_PASSED"
            ) || []
        )
    }, [listSelectEmployees])

    useEffect(() => {
        setFilteredListEmployees(filteredEmployees)
    }, [filteredEmployees])

    const getFormattedTimeStart = (date: string, timeStart: string) => {
        const currentDate = dayjs(date).format("YYYY-MM-DD")
        const currentTimeStart = timeStart || "00:00:00"
        return `${currentDate}T${currentTimeStart}`
        // return dayjs(`${currentDate}${currentTimeStart}`).format()
    }

    const getFormattedTimeEnd = (date: string, timeEnd: string) => {
        const currentDate = dayjs(date).format("YYYY-MM-DD")
        const currentTimeEnd = timeEnd || "00:00:00"
        return `${currentDate}T${currentTimeEnd}`
        // return dayjs(`${currentDate}${currentTimeEnd}`).format()
    }

    const getGender = (gender: string) => {
        if (gender === "М") {
            return "MALE"
        } else if (gender === "Ж") {
            return "FEMALE"
        }
        return "ANY"
    }

    const {
        data: dataApplicationEmployees,
        refetch: refreshDataApplicationEmployees,
        isFetching: loadingApplicationEmployees,
    } = outsourcingApi.endpoints.getOtsourcingApplicationDayEmployees.useQuery(
        {
            supplierCode: currentSupplier.id,
            store: props.addDayRecord?.shopId,
            direction: props.addDayRecord?.directionId,
            typeWork: props.addDayRecord?.typeWorkId,
            timeStart: getFormattedTimeStart(
                props.addDayRecord?.date,
                props.addDayRecord?.timeStart
            ),
            timeEnd: getFormattedTimeEnd(
                props.addDayRecord?.date,
                props.addDayRecord?.timeEnd
            ),
            gender: getGender(props.addDayRecord?.gender),
            guidTask: props.addDayRecord?.guidTask,
        },
        {
            skip: !props.visible && !props.addDayRecord?.date,
            refetchOnMountOrArgChange: true,
        }
    )

    useEffect(() => {
        if (props.visible && props.addDayRecord) {
            form.setFieldsValue({
                direction: props.addDayRecord.direction,
                store: props.addDayRecord.shop,
                typeWork: props.addDayRecord.typeWork,
                // comment: props.addDayRecord.data.comment, //
                // hoursPlan: props.addDayRecord.data.countPlan,
                // hoursPlan: getHoursPlan(props.addDayRecord.data),
                // hoursFact: props.addDayRecord.data.countFact,
                period: {
                    date: dayjs(props.addDayRecord.date),
                    time: [
                        dayjs(props.addDayRecord.timeStart, "HH:mm:ss"),
                        dayjs(props.addDayRecord.timeEnd, "HH:mm:ss"),
                    ],
                },
            })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.visible, props.addDayRecord])
    useEffect(() => {
        if (props.visible) {
            refreshTableEmployees()
            refreshDataApplicationEmployees()
        }
    }, [props.visible, refreshTableEmployees, refreshDataApplicationEmployees])

    useEffect(() => {
        if (!loadingApplicationEmployees && dataApplicationEmployees) {
            form.setFieldValue(
                "hoursPlan",
                getHoursPlan(dataApplicationEmployees.data)
            )
            form.setFieldValue(
                "hoursFact",
                getHoursFact(dataApplicationEmployees.data)
            )

            if (dataApplicationEmployees.data.length) {
                setTableEmployees(dataApplicationEmployees.data)
                form.setFieldsValue({
                    // если ранее был назначен неблагонадежный сотрудник, вычисляем его и рисуем его имя
                    employee: dataApplicationEmployees.data.map(
                        (employeeData) => {
                            const isEmployeePresent =
                                filteredListEmployees.some(
                                    (emp) =>
                                        emp.employeeGuid ===
                                        employeeData.employeeGuid
                                )
                            if (isEmployeePresent) {
                                return employeeData.employeeGuid || undefined
                            } else {
                                return listSelectEmployees?.data.tableContent.find(
                                    (emp) =>
                                        emp.employeeGuid ===
                                        employeeData.employeeGuid
                                )?.employee
                            }
                        }
                    ),

                    // СКАЗАЛИ ВРЕМЕННО СКРЫТЬ
                    // comment: dataApplicationEmployees.data.map(
                    //     (employeeData) => employeeData.comment
                    // ),
                    // note: dataApplicationEmployees.data
                    //     .map((employeeData) => employeeData.comment)
                    //     .join(","),
                })
            } else {
                setTableEmployees([
                    {
                        key: 0,
                        timeStart: props.addDayRecord.timeStart,
                        timeEnd: props.addDayRecord.timeEnd,
                        guidStringTask: props.addDayRecord.guidStringTask,
                    },
                ])
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dataApplicationEmployees, props.visible, listSelectEmployees])

    const close = () => {
        form.resetFields()
        props.setVisible(false)
        // dispatch(outsourcingActions.setViewAddEmployee(false));
    }

    const changeTableEmployee = useCallback(
        (
            index: number,
            employeeGuid: string | undefined,
            startTime: string,
            endTime: string,
            guidStringTask: string,
            employeeName: string | undefined
        ) => {
            const updateEmployeeGuid = (guid: string) => {
                setTableEmployees((employees) =>
                    employees.map((employee) =>
                        employee.guidStringTask === guidStringTask
                            ? { ...employee, employeeGuid: guid }
                            : employee
                    )
                )
            }

            if (!employeeGuid) {
                updateEmployeeGuid("")
                return
            }

            if (employeeGuid !== "") {
                const isAvailable = checkEmployeeAvailability(
                    employeeGuid,
                    startTime,
                    endTime,
                    employeeName
                )

                if (isAvailable) {
                    const newData = [...tableEmployees]
                    newData[index] = {
                        ...newData[index],
                        employeeGuid,
                        timeStart: startTime,
                        timeEnd: endTime,
                        guidStringTask,
                    }
                    setTableEmployees(newData)
                    form.setFieldValue("hoursFact", getHoursFact(newData))
                } else {
                    updateEmployeeGuid("")
                    form.setFieldsValue({ employee: { [index]: null } })
                }
            }
        },
        [form, tableEmployees]
    )
    const checkEmployeeAvailability = (
        employeeGuid: string | undefined,
        startTime: string,
        endTime: string,
        employeeName: string | undefined
    ) => {
        const foundEmployees = tableEmployees.filter(
            (employee) => employee.employeeGuid === employeeGuid
        )

        if (foundEmployees.length === 0) {
            return true // сотрудник доступен, если не найден
        }

        let isAvailable = true

        foundEmployees.forEach((employee) => {
            const isOverlapping = checkTimeCrossing(
                employee.timeStart,
                employee.timeEnd,
                startTime,
                endTime
            )

            if (isOverlapping) {
                openNotification(
                    "info",
                    employeeName || "",
                    `Сотрудник уже выбран в форме на время с ${dayjs(
                        employee.timeStart,
                        "HH:mm:ss"
                    ).format("HH:mm:ss")} до ${dayjs(
                        employee.timeEnd,
                        "HH:mm:ss"
                    ).format("HH:mm:ss")}`
                )
                isAvailable = false
            }
        })

        return isAvailable
    }

    const breakTimePeriodClick = useCallback(() => {
        setVisibleBreakTimePeriod(true)
    }, [])

    const applyParameters = useCallback(async () => {
        form.validateFields().then(async (formValues) => {
            const requestData: IOutsourcingApplicationAddDayRequest = {
                supplierCode: currentSupplier.id,
                dateFrom: dayjs
                    .tz(formValues.period.starDate, "Etc/GMT-10") // устанавливаем часово пояс
                    .startOf("day") // сбрасываем время на 00:00:00
                    .format(), // преобразуем в строку
                // харкожим - без таких преоразований в 1с не умеют работать с датой
                dateTo: dayjs
                    .tz(formValues.period.endDate, "Etc/GMT-10")
                    .startOf("day") // сбрасываем время на 00:00:00
                    .format(), // преобразуем в строку
                // харкожим - без таких преоразований в 1с не умеют работать с датой
                stores:
                    stateCommon.checkStores.length !==
                    stateCommon.availableStores.length
                        ? stateCommon.checkStores
                              .map((param) => param.id)
                              .join(",")
                        : "None",
                store: props.addDayRecord.shopId,
                direction: props.addDayRecord.directionId,
                typeWork: props.addDayRecord.typeWorkId,
                guidStringTask: props.addDayRecord.guidStringTask,
                guidTask: props.addDayRecord.guidTask,
                date: dayjs
                    .tz(formValues.period.date, "Etc/GMT-10")
                    .startOf("day") // сбрасываем время на 00:00:00
                    .format(), // преобразуем в строку
                // харкожим - без таких преоразований в 1с не умеют работать с датой
                employees: tableEmployees.map((employee) => {
                    if (employee.employeeGuid === "") {
                        return {
                            ...employee,
                            employeeGuid: EMPLOYEE_DELETION_ID,
                        }
                    }
                    return employee
                }),
            }
            try {
                await applicationDayAddPerformFetch(requestData).unwrap()
                openNotification(
                    "success",
                    "Готово",
                    "Сотрудники успешно добавлены в заявку"
                )
                close()
                props.refreshTableApplications()
            } catch {}
        })
    }, [
        applicationDayAddPerformFetch,
        close,
        currentSupplier.id,
        form,
        props.addDayRecord?.guidStringTask,
        props.addDayRecord?.directionId,
        props.addDayRecord?.shopId,
        props.addDayRecord?.typeWorkId,
        props.addDayRecord?.guidTask,
        stateCommon.availableStores.length,
        stateCommon.checkStores,
        stateOutsourcing.period.endDate,
        stateOutsourcing.period.startDate,
        tableEmployees,
    ])

    const closeBreakTimePeriod = useCallback(() => {
        formBreakTimePeriod.resetFields()
        setVisibleBreakTimePeriod(false)
    }, [formBreakTimePeriod])

    const applyParametersBreakTimePeriod = useCallback(async () => {
        formBreakTimePeriod.validateFields().then(async (formValues) => {
            setLoadingBreakTimePeriod(true)
            const momentStart = dayjs(props.addDayRecord?.timeStart, "HH:mm")
            let momentEnd = dayjs(props.addDayRecord?.timeEnd, "HH:mm")
            const hours = Math.floor(
                momentEnd.diff(momentStart, "hours") / formValues.rows
            )
            const newData: IOutsourcingAddDayEmployeeTableRow[] = []
            for (let i = 1; i <= formValues.rows; i++) {
                const oldData = tableEmployees[formValues.rows - i]
                    ? tableEmployees[formValues.rows - i]
                    : null
                const newTimeEnd = momentEnd.clone()
                const newTimeStart = momentEnd.clone().subtract(hours, "hour")
                if (i === formValues.rows) {
                    newData.unshift({
                        key: formValues.rows - i,
                        // employee: oldData ? oldData.employee : "",
                        employeeGuid: oldData ? oldData.employeeGuid : "",
                        timeStart: momentStart.format("HH:mm"),
                        timeEnd: newTimeEnd.format("HH:mm"),
                        guidStringTask: oldData ? oldData.guidStringTask : "",
                    })
                } else {
                    newData.unshift({
                        key: formValues.rows - i,
                        // employee: oldData ? oldData.employee : "",
                        employeeGuid: oldData ? oldData.employeeGuid : "",
                        timeStart: newTimeStart.format("HH:mm"),
                        timeEnd: newTimeEnd.format("HH:mm"),
                        guidStringTask: oldData ? oldData.guidStringTask : "",
                    })
                }
                momentEnd = newTimeStart //для dayjs
            }
            setTableEmployees(newData)
            closeBreakTimePeriod()
            setLoadingBreakTimePeriod(false)
        })
    }, [
        closeBreakTimePeriod,
        formBreakTimePeriod,
        props.addDayRecord?.timeEnd,
        props.addDayRecord?.timeStart,
        tableEmployees,
    ])

    return (
        <>
            <OutsourcingApplicationDayAddComponent
                visible={props.visible}
                loading={loadingListSelectEmployees || loading}
                applyParameters={applyParameters}
                close={close}
                form={form}
                // listEmployees={
                //     listSelectEmployees
                //         ? listSelectEmployees.data.tableContent
                //         : []
                // }
                listEmployees={listSelectEmployees ? filteredListEmployees : []}
                addDayRecord={props.addDayRecord}
                tableEmployees={tableEmployees}
                changeTableEmployee={changeTableEmployee}
                breakTimePeriodClick={breakTimePeriodClick}
            />
            <OutsourcingBreakTimePeriodComponent
                visible={visibleBreakTimePeriod}
                loading={loadingBreakTimePeriod}
                applyParameters={applyParametersBreakTimePeriod}
                close={closeBreakTimePeriod}
                form={formBreakTimePeriod}
                addDayRecord={props.addDayRecord}
            />
        </>
    )
}
