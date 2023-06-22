import moment from "moment";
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
} from "./types";
import { outsourcingApi } from "./api";
import scrollIntoView from "scroll-into-view";

export const getTableApplicationsContent = (response: {
  data: IOutsourcingApplicationsTableContentApi[];
}) => {
  const tableContent: IOutsourcingApplicationsTableRow[] = [];
  let direction: string[] = [];
  let typeWork: string[] = [];
  let shop: string[] = [];
  response.data.forEach((element, i) => {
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
      key: i,
      shop: element.shop.value,
      shopId: element.shop.id,
      typeWork: element.typeWork.value,
      typeWorkId: element.typeWork.id,
      direction: element.direction.value,
      directionId: element.direction.id,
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
  response.data.forEach((element, i) => {
    if (!city.includes(element.city)) {
      city.push(element.city);
    }
    element.date = moment(element.date, moment.ISO_8601).format("DD.MM.YYYY");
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
          draft.city = [...new Set([...draft.city, ...data.city])]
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
  let tableContent: IOutsourcingPretensionsTableRow[] =[]
  response.data.forEach((element, i) => {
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
      date: moment(element.date, moment.ISO_8601).format("DD.MM.YYYY"),
      guid: element.guid,
      name: element.name,
      number: element.number,
      status: element.status,
      responsible: element.responsible,
    })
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
      { supplierCode: supplierCode, stores: stores, dateFrom: dateFrom, dateTo: dateTo },
      (draft) => {
        if (data.tableContent.length) {
          draft.tableContent = draft.tableContent.concat(data.tableContent);
          draft.shop = [...new Set([...draft.shop, ...data.shop])]
          draft.status = [...new Set([...draft.status, ...data.status])]
          draft.responsible = [...new Set([...draft.responsible, ...data.responsible])]
          // @ts-ignore
          scrollIntoView(document.getElementById("pretensions-table"), {
            align: {
              top: 1,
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
  response.data.forEach((element, i) => {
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
      id: (i+1).toString(),
      employee: element.employee.value,
      employeeGuid: element.employee.id,
      direction: element.direction.value,
      directionGuid: element.direction.id,
      typeWork: element.typeWork.value,
      typeWorkGuid: element.typeWork.id,
      date: moment(element.date, moment.ISO_8601).format("DD.MM.YYYY"),
      countFact: element.countFact,
      countPretension: 0

    })
  });
  const data: IOutsourcingSelectionEmployeesResponse = {
    tableContent: tableContent,
    employee: employee,
    direction: direction,
    typeWork: typeWork,
  };
  return data;
};