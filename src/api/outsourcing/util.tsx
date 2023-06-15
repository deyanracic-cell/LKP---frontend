import moment from "moment";
import {
  IOutsourcingApplicationsTableContentApi,
  IOutsourcingApplicationsTableRow,
  IOutsourcingApplicationsResponse,
  IOutsourcingEmployeesResponse,
  IOutsourcingEmployeesTableRow,
} from "./types";
import { outsourcingApi } from "./api";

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
    // const t = moment(element.date, moment.ISO_8601)
    element.date = moment(element.date, "YYYY-MM-DD").format("DD.MM.YYYY");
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
          // console.log(current(draft))
          // draft.tableContent = draft.tableContent.concat(newData);
          draft.tableContent = draft.tableContent.concat(data.tableContent);
          draft.city = [...new Set([...draft.city, ...data.city])]
          // if (!draft.city.includes(newData.city)) {
          //   draft.city.push(newData.city);
          // }
          // console.log(current(draft))
          //@ts-ignore
          scrollIntoView(document.getElementById("employees-table"), {
            align: {
              top: 0.5,
            },
          });
        }
      }
    )
  );
};
