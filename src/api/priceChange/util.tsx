import { actionStatus, IWaresLists, StatusApplication } from "types/priceChange";
import { IApplicationsApi, IApplicationsColumn, IApplications, IWaresGroupsApi, IWaresGroupsResponse, IWaresListsApi, IRegionPriceWaresApi, IApprovalApi } from "./types";
import moment from "moment";
import { IValue } from "types";
import { priceChangeApi } from "./api";

export const getTableContent = (data: IApplicationsApi[]) => {
  //собираем в древоводиный массив
  const tableContent: IApplications[] = data.reduce(
    (a: IApplications[], c: IApplicationsApi) => {
      let children: IApplicationsColumn = {
        key: c.id,
        name: c.name,
        number: c.number,
        date: moment(c.date, moment.ISO_8601).format("DD.MM.YYYY"),
        applicationId: c.id,
        focus: c.focus,
      };
      const index = a.findIndex((i: IApplications) => i.key === c.status.id);
      if (index > -1) {
        a[index].children.push(children);
      } else {
        let parent: IApplications = {
          key: c.status.id,
          name: c.status.value,
          number: "",
          date: "",
          children: [children],
          applicationId: "",
          focus: false,
          sortStatus: actionStatus.get(c.status.id as StatusApplication)?.orderNum
        };
        a.push(parent);
      }
      return a;
    },
    []
  );
  return tableContent;
};
export const getWaresGroupsTable = (data: IWaresGroupsApi[]) => {
  const tableContent: IWaresGroupsResponse[] = [];
  data.forEach((element: IWaresGroupsApi, index) => {
    tableContent.push({
      key: element.id,
      id: element.id,
      date: moment(element.date, moment.ISO_8601).format("DD.MM.YYYY"),
      name: element.name,
      active: element.active
    } as IWaresGroupsResponse);
  });
  return tableContent;
};


export const getTableWaresListContent = (data: IWaresListsApi[]) => {
  const tableContent: IWaresLists[] = [];
  const regionId: string[] = [];
  const positions: string[] = [];
  const regions: IValue[] = [];
  const changedWaresId: string[] = [];
  const changedWaresPrice: { id: string; regId: string; price: number }[] =
    [];

  data.forEach((i: IWaresListsApi) => {
    i.regionsPrice.forEach((r: IRegionPriceWaresApi) => {
      if (!regionId.includes(r.id)) {
        regionId.push(r.id);
        regions.push({ id: r.id, value: r.value });
      }
      if (r.approval) {
        r.approval?.forEach((a: IApprovalApi) => {
          if (!positions.includes(a.position)) {
            positions.push(a.position);
          }
        });
      }
      if (i.changed && r.newPrice) {
        changedWaresPrice.push({ id: i.id, regId: r.id, price: r.newPrice });
      }
    });
    tableContent.push({
      id: i.id,
      activity: i.activity,
      name: i.name,
      code: i.code,
      producer: i.producer,
      regionsPrice: i.regionsPrice,
    });
    if (i.changed) {
      changedWaresId.push(i.id);
    }
  });
  return {
    tableContent: tableContent,
    regions: regions,
    changedWaresId: changedWaresId,
    changedWaresPrice: changedWaresPrice,
    approvalPositions: positions,
  };
}

export const updateApplicationTableData = (supplierId: string, applicationId: string, dispatch:any)=>{
  
  const { data } = priceChangeApi.endpoints.getApplications.useQuery({
    supplierId: supplierId,
    applicationId: applicationId,
  });
  dispatch(
    priceChangeApi.util.updateQueryData(
      "getApplications",
      { supplierId: supplierId },
      (draft) => {
        if (data?.dataApi[0]) {
          const contentApi = { ...data?.dataApi[0] };
          contentApi.focus = true;
          const index = draft.dataApi.findIndex(
            (s) => s.id === contentApi.id
          );
          if (index > -1) {
            draft.dataApi[index] = contentApi;
          } else {
            draft.dataApi.push(contentApi);
          }
        }
        if (data?.tableContent[0]) {
          const content = { ...data?.tableContent[0] };
          content.focus = true;
          const index = draft.tableContent.findIndex(
            (s) => s.key === content.key
          );
          if (index > -1) {
            draft.tableContent[index] = content;
          } else {
            draft.tableContent.push(content);
          }
        }
      }
    )
  );
  // const expandedRowKeys: string[] = yield select(getExpandedRowKeysState);
  // if (!expandedRowKeys.includes(content.status.id)){
  //   yield put(priceChangeActions.setExpandedRowKeys([...expandedRowKeys, content.status.id]));
  // }
}