/* eslint-disable */

import dayjs from 'dayjs';
import {
    IOutsourcingApplicationsApiResponse,
    IOutsourcingApplicationsForReportApiResponse,
    IOutsourcingApplicationsForReportResponse,
    IOutsourcingApplicationsResponse,
    IOutsourcingApplicationsTableRow,
    IOutsourcingEmployeesApiResponse,
    IOutsourcingEmployeesResponse,
    IOutsourcingPretensionEmployeeTableRow,
    IOutsourcingPretensionInfoApi,
    IOutsourcingPretensionInfoResponse,
    IOutsourcingPretensionsResponse,
    IOutsourcingPretensionsTableApi,
    IOutsourcingPretensionsTableRow,
    IOutsourcingSelectionEmployeesApi,
    IOutsourcingSelectionEmployeesResponse,
    IOutsourcingWorkTypesResponse,
} from './types';
import { outsourcingApi } from './api';
import scrollIntoView from 'scroll-into-view';
import { DateFormat, IOutsourcingTypeWorks } from 'types';
import { uuidv4 } from '../../modules/undersupply';

export const getWorkTypes = (response: IOutsourcingWorkTypesResponse): IOutsourcingTypeWorks[] => {
    return response.resultCode === 0
        ? response.data?.map((i) => ({
              guid: i.guid,
              name: i.value,
          }))
        : [];
};

export const getTableApplicationsContent = (
    response: IOutsourcingApplicationsForReportApiResponse,
) => {
    const tableContent: IOutsourcingApplicationsTableRow[] = [];
    let direction: string[] = [];
    let typeWork: string[] = [];
    let shop: string[] = [];
    response?.data?.forEach((element, i) => {
        if (!direction.includes(element.direction.value)) {
            direction.push(element.direction.value);
        }
        if (!typeWork.includes(element.typeWork.value)) {
            typeWork.push(element.typeWork.value);
        }
        if (!shop.includes(element.shop.value)) {
            shop.push(element.shop.value);
        }
        if (!shop.includes(element.shop.value)) {
            shop.push(element.shop.value);
        }
        let obj = {
            key: element.guidStringTask, //составной уникальный ключ, для дальнейшего обновления данных
            // key: `${element.shop.id}_${element.typeWork.id}_${element.direction.id}`,//составной уникальный ключ, для дальнейшего обновления данных
            shop: element.shop.value,
            shopId: element.shop.id,
            typeWork: element.typeWork.value,
            typeWorkId: element.typeWork.id,
            direction: element.direction.value,
            directionId: element.direction.id,
            guidStringTask: element.guidStringTask,
            gender: element.gender,
            comment: element.comment,
            outsourcingApplication: element.outsourcingApplication,
        };
        element.outsourcingApplication.forEach((d) => {
            //@ts-ignore
            obj[d.date] = d;
        });
        //@ts-ignore
        tableContent.push(obj);
    });
    const data: IOutsourcingApplicationsForReportResponse = {
        messages: response.messages,
        resultCode: response.resultCode,
        data: {
            tableContent: tableContent,
            typeWork: typeWork,
            direction: direction,
            shop: shop,
        },
    };
    return data;
};

export const convertResponseToTableApplicationsContent = (
    response: IOutsourcingApplicationsApiResponse,
): IOutsourcingApplicationsResponse => {
    const result: IOutsourcingApplicationsTableRow[] = [];

    response?.data?.applications.forEach((application) => {
        const currApplications = application.outsourcingApplication.map((item) => ({
            ...item,
            timeStart: application?.timeStart || '',
            timeEnd: application?.timeEnd || '',
        }));

        const obj: IOutsourcingApplicationsTableRow = {
            key: uuidv4(),
            shop: application.shop.value,
            shopId: application.shop.id,
            typeWork: application.typeWork.value,
            typeWorkId: application.typeWork.id,
            direction: application.direction.value,
            directionId: application.direction.id,
            guidStringTask: '',
            gender: application.gender,
            comment: '',
            timeStart: application.timeStart,
            timeEnd: application.timeEnd,
            outsourcingApplication: currApplications,
        };
        currApplications.forEach((d) => {
            obj[d.date] = d;
        });

        result.push(obj);
    });

    return {
        ...response,
        data: {
            ...response.data,
            tableContent: result,
        },
    };
};

export const getTableEmployeesContent = (response: IOutsourcingEmployeesApiResponse) => {
    let city: string[] = [];
    response?.data?.forEach((element, i) => {
        if (!city.includes(element.city)) {
            city.push(element.city);
        }
        element.date = element.date
            ? dayjs(element.date, DateFormat.toStringYYY).format('DD.MM.YYYY')
            : '';
        element.birthdate = element.birthdate
            ? dayjs(element.birthdate, DateFormat.toStringYYY).format('DD.MM.YYYY')
            : '';
        element.passport = element.passportSeries + ' ' + element.passportNumber;
    });
    const data: IOutsourcingEmployeesResponse = {
        resultCode: response.resultCode,
        messages: response.messages,
        data: { tableContent: response.data, city: city },
    };
    return data;
};

export const updateEmployees = async (
    supplierCode: string,
    stores: string,
    response: IOutsourcingEmployeesResponse,
    dispatch: (arg0: any) => void,
) => {
    // if(response.resultCode ===0){
    dispatch(
        outsourcingApi.util.updateQueryData(
            'getOutsourcingEmployees',
            { supplierCode: supplierCode, stores: stores },
            (draft) => {
                if (response.data.tableContent.length) {
                    // draft.data.tableContent = draft.data.tableContent.concat(
                    //   response.data.tableContent
                    // );
                    response.data.tableContent.forEach((element) => {
                        const index = draft.data.tableContent.findIndex(
                            (s) => s.employeeGuid === element.employeeGuid,
                        );

                        if (index > -1) {
                            draft.data.tableContent[index] = element;
                        } else {
                            draft.data.tableContent.push(element);
                        }
                    });
                    draft.data.city = [...new Set([...draft.data.city, ...response.data.city])];
                    // @ts-ignore
                    scrollIntoView(document.getElementById('employees-table'), {
                        align: {
                            top: 1,
                        },
                    });
                }
            },
        ),
    );

    // }
};

export const getTablePretensionsContent = (response: IOutsourcingPretensionsTableApi) => {
    let shop: string[] = [];
    let status: string[] = [];
    let responsible: string[] = [];
    let tableContent: IOutsourcingPretensionsTableRow[] = [];
    response?.data?.forEach((element, i) => {
        if (!shop.includes(element.shop.value)) {
            shop.push(element.shop.value);
        }
        if (!status.includes(element.status)) {
            status.push(element.status);
        }
        if (!responsible.includes(element.responsible)) {
            responsible.push(element.responsible);
        }
        tableContent.push({
            shop: element.shop.value,
            date: dayjs(element.date, DateFormat.toStringYYY).format('DD.MM.YYYY'),
            guid: element.guid,
            name: element.name,
            number: element.number,
            status: element.status,
            responsible: element.responsible,
        });
    });
    const data: IOutsourcingPretensionsResponse = {
        resultCode: response.resultCode,
        messages: response.messages,

        data: {
            tableContent: tableContent,
            shop: shop,
            status: status,
            responsible: responsible,
        },
    };
    return data;
};

export const updatePretensions = async (
    supplierCode: string,
    stores: string,
    dateFrom: string,
    dateTo: string,
    response: IOutsourcingPretensionsResponse,
    dispatch: (arg0: any) => void,
) => {
    // if(response.resultCode ===0){
    dispatch(
        outsourcingApi.util.updateQueryData(
            'getOtsourcingPretensions',
            {
                supplierCode: supplierCode,
                stores: stores,
                dateFrom: dateFrom,
                dateTo: dateTo,
            },
            (draft) => {
                if (response.data.tableContent.length) {
                    // draft.tableContent = draft.tableContent.concat(data.tableContent);
                    draft.data.shop = [...new Set([...draft.data.shop, ...response.data.shop])];
                    draft.data.status = [
                        ...new Set([...draft.data.status, ...response.data.status]),
                    ];
                    draft.data.responsible = [
                        ...new Set([...draft.data.responsible, ...response.data.responsible]),
                    ];
                    const index = draft.data.tableContent.findIndex(
                        (s) => s.guid === response.data.tableContent[0].guid,
                    );
                    let scrollElement, top;
                    if (index > -1) {
                        draft.data.tableContent[index] = response.data.tableContent[0];
                        scrollElement = document
                            .getElementById('pretensions-table')
                            ?.querySelectorAll(
                                "[data-row-key='" + response.data.tableContent[0].guid + "']",
                            )[0];
                        top = 0.5;
                    } else {
                        draft.data.tableContent = draft.data.tableContent.concat(
                            response.data.tableContent,
                        );
                        scrollElement = document.getElementById('pretensions-table');
                        top = 1;
                    }
                    // @ts-ignore
                    scrollIntoView(scrollElement, {
                        align: {
                            top: top,
                        },
                    });
                }
            },
        ),
    );

    // }
};

export const getTableSelectionEmployeesContent = (response: IOutsourcingSelectionEmployeesApi) => {
    let employee: string[] = [];
    let direction: string[] = [];
    let typeWork: string[] = [];
    let tableContent: IOutsourcingPretensionEmployeeTableRow[] = [];
    response?.data?.forEach((element, i) => {
        if (!typeWork.includes(element.typeWork.value)) {
            typeWork.push(element.typeWork.value);
        }
        if (!direction.includes(element.direction.value)) {
            direction.push(element.direction.value);
        }
        if (!employee.includes(element.employee.value)) {
            employee.push(element.employee.value);
        }
        tableContent.push({
            id: (i + 1).toString(),
            employee: element.employee.value,
            employeeGuid: element.employee.id,
            direction: element.direction.value,
            directionGuid: element.direction.id,
            typeWork: element.typeWork.value,
            typeWorkGuid: element.typeWork.id,
            date: dayjs(element.date, DateFormat.toStringYYY).format('DD.MM.YYYY'),
            countFact: element.countFact,
            countPretension: element.countPretension,
        });
    });
    const data: IOutsourcingSelectionEmployeesResponse = {
        resultCode: response.resultCode,
        messages: response.messages,
        data: {
            tableContent: tableContent,
            employee: employee,
            direction: direction,
            typeWork: typeWork,
        },
    };
    return data;
};

export const getPretensionInfoContent = (response: IOutsourcingPretensionInfoApi) => {
    const element = response.data;
    const res: IOutsourcingPretensionInfoResponse = {
        resultCode: response.resultCode,
        messages: response.messages,
    };
    if (element) {
        res.data = {
            shop: element.shop.id,
            date: dayjs(element.date, DateFormat.toStringYYY).format('DD.MM.YYYY'),
            guid: element.guid,
            name: element.name,
            number: element.number,
            status: element.status,
            responsible: element.responsible,
            employees: getTableSelectionEmployeesContent({
                resultCode: response.resultCode,
                messages: response.messages,
                data: element.employees,
            }),
            dateFrom: dayjs(element.dateFrom, DateFormat.toStringYYY),
            dateTo: dayjs(element.dateTo, DateFormat.toStringYYY),
            comment: element.comment,
            canEdit: element.canEdit,
            canSendToApprove: element.canSendToApprove,
        };
    }
    return res;
};

export const updateApplications = async (
    supplierCode: string,
    stores: string,
    dateFrom: string,
    dateTo: string,
    response: IOutsourcingApplicationsForReportResponse,
    dispatch: (arg0: any) => void,
) => {
    dispatch(
        outsourcingApi.util.updateQueryData(
            'getOutsourcingApplicationsForReport',
            {
                supplierCode: supplierCode,
                stores: stores,
                dateFrom: dateFrom,
                dateTo: dateTo,
            },
            (draft) => {
                if (response.data.tableContent.length) {
                    draft.data.shop = [...new Set([...draft.data.shop, ...response.data.shop])];
                    draft.data.typeWork = [
                        ...new Set([...draft.data.typeWork, ...response.data.typeWork]),
                    ];
                    draft.data.direction = [
                        ...new Set([...draft.data.direction, ...response.data.direction]),
                    ];

                    let scrollElement, top, elementKey;

                    response.data.tableContent.forEach(
                        (element: IOutsourcingApplicationsTableRow) => {
                            const index = draft.data.tableContent.findIndex(
                                (s) => s.key === element.key,
                            );

                            if (index > -1) {
                                draft.data.tableContent[index] = element;
                                elementKey = element.key;
                            } else {
                                draft.data.tableContent = draft.data.tableContent.concat(
                                    response.data.tableContent,
                                );
                            }
                        },
                    );

                    if (elementKey) {
                        scrollElement = document
                            .getElementById('pretensions-table')
                            ?.querySelectorAll("[data-row-key='" + elementKey + "']")[0];
                        top = 0.5;
                    } else {
                        scrollElement = document.getElementById('outsourcing-table');
                        top = 1;
                    }
                    // @ts-ignore
                    scrollIntoView(scrollElement, {
                        align: {
                            top: top,
                        },
                    });
                }
            },
        ),
    );
};
