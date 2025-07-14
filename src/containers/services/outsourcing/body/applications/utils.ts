import dayjs from "dayjs"
import { IOutsourcingAddDayEmployeeTableRow } from "api/outsourcing/types"

const formatHoursAndMinutes = (totalMinutes: number): string => {
    let hours = Math.floor(totalMinutes / 60)
    let minutes = totalMinutes % 60

    while (minutes >= 60) {
        hours += 1
        minutes -= 60
    }

    return `${hours} ч. ${minutes < 10 ? "0" : ""}${minutes} мин.`
}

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

            const diffMinutes = endTime.isAfter(startTime)
                ? endTime.diff(startTime, "minutes")
                : dayjs("24:00", "HH:mm").diff(startTime, "minutes") +
                  endTime.diff(dayjs("00:00", "HH:mm"), "minutes")

            return totalMinutes + diffMinutes
        }

        return totalMinutes
    }, 0)
}

export const getHoursPlan = (
    tableEmployees: IOutsourcingAddDayEmployeeTableRow[]
) => {
    return formatHoursAndMinutes(getHours(tableEmployees, false))
}

export const getHoursFact = (
    tableEmployees: IOutsourcingAddDayEmployeeTableRow[]
) => {
    return formatHoursAndMinutes(getHours(tableEmployees, true))
}

export const getNameGender = (gender: string) => {
    if (gender === "М") {
        return "MALE"
    } else if (gender === "Ж") {
        return "FEMALE"
    }
    return "ANY"
}

export const getFormattedTime = (date: string, time: string) => {
    const currentDate = dayjs(date).format("YYYY-MM-DD")
    const currentTimeStart = time || "00:00:00"
    return `${currentDate}T${currentTimeStart}`
}

export const changeTimeEndInApplications = (
    applications: IOutsourcingAddDayEmployeeTableRow[]
): IOutsourcingAddDayEmployeeTableRow[] => {
    console.log("applications", applications)
    return applications.map((application) => {
        const timeEnd = application?.timeEnd || ""
        const timeBreak = application?.timeBreak || 0

        if (!timeEnd) {
            return application
        }

        const [hoursStr, minutesStr, secondsStr = "00"] = timeEnd.split(":")
        const hours = Number(hoursStr)
        const minutes = Number(minutesStr)
        const seconds = Number(secondsStr)

        const isInvalidTime =
            Number.isNaN(hours) ||
            Number.isNaN(minutes) ||
            Number.isNaN(seconds) ||
            hours < 0 ||
            minutes < 0 ||
            minutes > 59 ||
            seconds < 0 ||
            seconds > 59

        if (isInvalidTime) {
            return application
        }

        const baseTime = dayjs().hour(hours).minute(minutes).second(seconds)
        const breakHours = Math.floor(timeBreak)
        const breakMinutes = Math.round((timeBreak - breakHours) * 60)
        const newTimeEnd = baseTime
            .add(breakHours, "hour")
            .add(breakMinutes, "minute")
            .format("HH:mm:ss")

        return { ...application, timeEnd: newTimeEnd }
    })
}
