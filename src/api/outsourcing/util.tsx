import dayjs from "dayjs";
import {
  IOutsourcingApplicationsTableContentApi,
  IOutsourcingApplicationsTableRow,
  IOutsourcingApplicationsResponse,
  IOutsourcingEmployeesResponse,
  IOutsourcingPretensionsResponse,
  IOutsourcingPretensionsTableApi,
  IOutsourcingPretensionsTableRow,
  IOutsourcingEmployeesTableRow,
  IOutsourcingSelectionEmployeesResponse,
  IOutsourcingPretensionEmployeeTableRow,
  IOutsourcingSelectionEmployeesApi,
  IOutsourcingPretensionInfoApi,
  IOutsourcingPretensionInfoResponse,
} from "./types";
import { outsourcingApi } from "./api";
import scrollIntoView from "scroll-into-view";
import { DateFormat } from "types";

export const getTableApplicationsContent = (response: {
  data: IOutsourcingApplicationsTableContentApi[];
}) => {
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
      key: element.guidStringTask,//составной уникальный ключ, для дальнейшего обновления данных 
      // key: `${element.shop.id}_${element.typeWork.id}_${element.direction.id}`,//составной уникальный ключ, для дальнейшего обновления данных 
      shop: element.shop.value,
      shopId: element.shop.id,
      typeWork: element.typeWork.value,
      typeWorkId: element.typeWork.id,
      direction: element.direction.value,
      directionId: element.direction.id,
      guidStringTask: element.guidStringTask,
    };
    element.outsourcingApplication.forEach((d) => {
      //@ts-ignore
      obj[d.date] = d;
    });
    tableContent.push(obj);
  });
  const data: IOutsourcingApplicationsResponse = {
    tableContent: tableContent,
    typeWork: typeWork,
    direction: direction,
    shop: shop,
  };
  return data;
};

export const getTableEmployeesContent = (response: {
  data: IOutsourcingEmployeesTableRow[];
}) => {
  let city: string[] = [];
  response?.data?.forEach((element, i) => {
    if (!city.includes(element.city)) {
      city.push(element.city);
    }
    element.date = element.date ? dayjs(element.date, DateFormat.toStringYYY).format("DD.MM.YYYY") : '';
  });
  const data: IOutsourcingEmployeesResponse = {
    tableContent: response.data,
    city: city,
  };
  return data;
};

export const updateEmployees = async (
  supplierCode: string,
  stores: string,
  data: IOutsourcingEmployeesResponse,
  dispatch: (arg0: any) => void
) => {
  dispatch(
    outsourcingApi.util.updateQueryData(
      "getOtsourcingEmployees",
      { supplierCode: supplierCode, stores: stores },
      (draft) => {
        if (data.tableContent.length) {
          draft.tableContent = draft.tableContent.concat(data.tableContent);
          draft.city = [...new Set([...draft.city, ...data.city])];
          // @ts-ignore
          scrollIntoView(document.getElementById("employees-table"), {
            align: {
              top: 1,
            },
          });
        }
      }
    )
  );
};

export const getTablePretensionsContent = (response: {
  data: IOutsourcingPretensionsTableApi[];
}) => {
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
      date: dayjs(element.date, DateFormat.toStringYYY).format("DD.MM.YYYY"),
      guid: element.guid,
      name: element.name,
      number: element.number,
      status: element.status,
      responsible: element.responsible,
    });
  });
  const data: IOutsourcingPretensionsResponse = {
    tableContent: tableContent,
    shop: shop,
    status: status,
    responsible: responsible,
  };
  return data;
};

export const updatePretensions = async (
  supplierCode: string,
  stores: string,
  dateFrom: string,
  dateTo: string,
  data: IOutsourcingPretensionsResponse,
  dispatch: (arg0: any) => void
) => {
  dispatch(
    outsourcingApi.util.updateQueryData(
      "getOtsourcingPretensions",
      {
        supplierCode: supplierCode,
        stores: stores,
        dateFrom: dateFrom,
        dateTo: dateTo,
      },
      (draft) => {
        if (data.tableContent.length) {
          // draft.tableContent = draft.tableContent.concat(data.tableContent);
          draft.shop = [...new Set([...draft.shop, ...data.shop])];
          draft.status = [...new Set([...draft.status, ...data.status])];
          draft.responsible = [
            ...new Set([...draft.responsible, ...data.responsible]),
          ];
          const index = draft.tableContent.findIndex(
            (s) => s.guid === data.tableContent[0].guid
          );
          let scrollElement, top;
          if (index > -1) {
            draft.tableContent[index] = data.tableContent[0];
            scrollElement = document
              .getElementById("pretensions-table")
              ?.querySelectorAll(
                "[data-row-key='" + data.tableContent[0].guid + "']"
              )[0];
            top = 0.5;
          } else {
            draft.tableContent = draft.tableContent.concat(data.tableContent);
            scrollElement = document.getElementById("pretensions-table");
            top = 1;
          }
          // @ts-ignore
          scrollIntoView(scrollElement, {
            align: {
              top: top,
            },
          });
        }
      }
    )
  );
};

export const getTableSelectionEmployeesContent = (response: {
  data: IOutsourcingSelectionEmployeesApi[];
}) => {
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
      date: dayjs(element.date, DateFormat.toStringYYY).format("DD.MM.YYYY"),
      countFact: element.countFact,
      countPretension: element.countPretension,
    });
  });
  const data: IOutsourcingSelectionEmployeesResponse = {
    tableContent: tableContent,
    employee: employee,
    direction: direction,
    typeWork: typeWork,
  };
  return data;
};

export const getPretensionInfoContent = (response: {
  data: IOutsourcingPretensionInfoApi;
}) => {
  const element = response.data;
  const data: IOutsourcingPretensionInfoResponse = {
    shop: element.shop.id,
    date: dayjs(element.date, DateFormat.toStringYYY).format("DD.MM.YYYY"),
    guid: element.guid,
    name: element.name,
    number: element.number,
    status: element.status,
    responsible: element.responsible,
    employees: getTableSelectionEmployeesContent({ data: element.employees }),
    dateFrom: dayjs(element.dateFrom, DateFormat.toStringYYY),
    dateTo: dayjs(element.dateTo, DateFormat.toStringYYY),
    comment: element.comment,
    canEdit: element.canEdit,
    canSendToApprove: element.canSendToApprove,
  };
  return data;
};

export const updateApplications = async (
  supplierCode: string,
  stores: string,
  dateFrom: string,
  dateTo: string,
  data: IOutsourcingApplicationsResponse,
  dispatch: (arg0: any) => void
) => {
  dispatch(
    outsourcingApi.util.updateQueryData(
      "getOtsourcingApplications",
      {
        supplierCode: supplierCode,
        stores: stores,
        dateFrom: dateFrom,
        dateTo: dateTo,
      },
      (draft) => {
        if (data.tableContent.length) {
          draft.shop = [...new Set([...draft.shop, ...data.shop])];
          draft.typeWork = [...new Set([...draft.typeWork, ...data.typeWork])];
          draft.direction = [...new Set([...draft.direction, ...data.direction])];
          const index = draft.tableContent.findIndex(
            (s) => s.key === data.tableContent[0].key
          );
          let scrollElement, top;
          if (index > -1) {
            draft.tableContent[index] = data.tableContent[0];
            scrollElement = document
              .getElementById("pretensions-table")
              ?.querySelectorAll(
                "[data-row-key='" + data.tableContent[0].key + "']"
              )[0];
            top = 0.5;
          } else {
            draft.tableContent = draft.tableContent.concat(data.tableContent);
            scrollElement = document.getElementById("outsourcing-table");
            top = 1;
          }
          // @ts-ignore
          scrollIntoView(scrollElement, {
            align: {
              top: top,
            },
          });
        }
      }
    )
  );
};
