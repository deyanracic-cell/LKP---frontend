import {
    IOutsourcingApplications,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types';
import {
    IApplicationEmployeeInfo,
    IApplicationEmployeesByDate,
    IAvailableStores,
    IValue,
} from 'types';

export const getApplicationEmployees = (data: IOutsourcingApplicationsTableRow[]) => {
    const res: IApplicationEmployeeInfo[] = [];

    if (!data) {
        return res;
    }

    data.forEach((row) => {
        row.outsourcingApplication.forEach((appRow) => {
            res.push({
                employee: appRow.employee,
                guidEmployee: appRow.guidEmployee,
                guidStringTask: appRow.guidStringTask,
                date: appRow.date,
            });
        });
    });
    return res;
};

export const getGroupEmployeesByDateAndTask = (data: IOutsourcingApplicationsTableRow[]) => {
    const employeesWithTaskInfo: IOutsourcingApplicationsByDate[] = [];
    const employeesGroupedByDate: IApplicationEmployeesByDate = {};

    data.forEach((row) => {
        const taskInfo = {
            directionId: row.directionId,
            typeWorkId: row.typeWorkId,
            shop: row.shop,
            shopId: row.shopId,
            key: row.key,
            direction: row.direction,
            typeWork: row.typeWork,
        };
        row.outsourcingApplication.forEach((e) => {
            employeesWithTaskInfo.push({ ...e, ...taskInfo });
        });
    });

    employeesWithTaskInfo.forEach((row) => {
        employeesGroupedByDate[row.date] = !employeesGroupedByDate[row.date]
            ? [{ ...row }]
            : [...employeesGroupedByDate[row.date], { ...row }];
    });

    return employeesGroupedByDate;
};

export const filterApplicationsByDateAndTask = (
    record: IOutsourcingApplicationsTableRow,
    value: IOutsourcingApplications,
    applicationEmployeesByDate: IApplicationEmployeesByDate,
): IOutsourcingApplicationsByDate[] => {
    const application = applicationEmployeesByDate[value?.date];

    if (!application) {
        return [];
    }

    return application.filter(
        (r) =>
            r.directionId === record.directionId &&
            r.typeWorkId === record.typeWorkId &&
            r.date === value.date &&
            r.guidTask === value.guidTask &&
            r.timeStart === value.timeStart &&
            r.timeEnd === value.timeEnd &&
            r.gender === value.gender &&
            r.shopId === record.shopId,
    );
};

export const buildCommonFormValues = (
    availableFormats: IValue[],
    availableCities: IValue[],
    availableStores: IAvailableStores[],
) => {
    const formatsIds = availableFormats.map((p) => p.id);
    const citiesIds = availableCities.map((p) => p.id);
    const storesIds = availableStores.map((p) => p.id);

    return {
        formatsIds,
        citiesIds,
        storesIds,
        formValues: {
            formats: formatsIds,
            cities: citiesIds,
            stores: storesIds,
        },
    };
};
