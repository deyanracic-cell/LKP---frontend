import {
    IFilterForOutsourcingApplications,
    IOutsourcingAddDayEmployeeTableRow,
    IOutsourcingApplicationsTableAddTableRow,
} from 'api/outsourcing/types';
import dayjs from 'dayjs';
import { IFilteredDataForOutsourcingApplications } from 'types';

const formatHoursAndMinutes = (totalMinutes: number): string => {
    let hours = Math.floor(totalMinutes / 60);
    let minutes = totalMinutes % 60;

    while (minutes >= 60) {
        hours += 1;
        minutes -= 60;
    }

    return `${hours} ч. ${minutes < 10 ? '0' : ''}${minutes} мин.`;
};

const getHours = (tableEmployees: IOutsourcingAddDayEmployeeTableRow[], fact: boolean): number => {
    return tableEmployees.reduce((totalMinutes, employee) => {
        if ((employee.employeeGuid || !fact) && employee.timeEnd && employee.timeStart) {
            if (employee?.timeWork && typeof employee?.timeWork === 'number') {
                const time = employee?.timeWork || 0;
                const minutes = Math.round(time * 60);

                return totalMinutes + minutes;
            }

            const startTime = dayjs(employee.timeStart, 'HH:mm');
            const endTime = dayjs(employee.timeEnd, 'HH:mm');

            const diffMinutes = endTime.isAfter(startTime)
                ? endTime.diff(startTime, 'minutes')
                : dayjs('24:00', 'HH:mm').diff(startTime, 'minutes') +
                  endTime.diff(dayjs('00:00', 'HH:mm'), 'minutes');

            return totalMinutes + diffMinutes;
        }

        return totalMinutes;
    }, 0);
};

export const getHoursPlan = (tableEmployees: IOutsourcingAddDayEmployeeTableRow[]) => {
    return formatHoursAndMinutes(getHours(tableEmployees, false));
};

export const getHoursFact = (tableEmployees: IOutsourcingAddDayEmployeeTableRow[]) => {
    return formatHoursAndMinutes(getHours(tableEmployees, true));
};

export const getNameGender = (gender: string) => {
    if (gender === 'М') {
        return 'MALE';
    } else if (gender === 'Ж') {
        return 'FEMALE';
    }
    return 'ANY';
};

export const getFormattedTime = (date: string, time: string) => {
    const currentDate = dayjs(date).format('YYYY-MM-DD');
    const currentTimeStart = time || '00:00:00';
    return `${currentDate}T${currentTimeStart}`;
};

export const checkShowDeleteButton = (record: IOutsourcingApplicationsTableAddTableRow) => {
    if (!record || !record.outsourcingApplication || record.outsourcingApplication.length === 0) {
        return false;
    }

    return record.outsourcingApplication.some((item) => item.guidEmployee === record.employeeGuid);
};

export const transformFilter = (
    filter: IFilteredDataForOutsourcingApplications,
): IFilterForOutsourcingApplications[] => {
    const mapping: Record<string, string> = {
        stores: 'shop',
        direction: 'direction',
        typeWork: 'typeWork',
        employeeGuid: 'employeeGuid',
    };

    return Object.entries(filter)
        .filter(([key, values]) => key !== 'period' && Array.isArray(values) && values.length > 0)
        .map(([key, values]) => ({
            id: mapping[key] ?? key,
            value: values.join(','),
        }));
};

export const getTotalCountRowInfo = (
    newTableRows: IOutsourcingApplicationsTableAddTableRow[],
    dayKey: string,
) => {
    if (newTableRows.length === 0) return null;

    return newTableRows[0].outsourcingApplication
        .filter((e) => e.date === dayKey)
        .reduce(
            (acc, curr) => {
                acc.fact += curr.countFact;
                acc.plan += curr.countPlan;
                return acc;
            },
            {
                fact: 0,
                plan: 0,
            },
        );
};
