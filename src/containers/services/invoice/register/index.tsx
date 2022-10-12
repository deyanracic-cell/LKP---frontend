import { Register } from "components/services/invoice/register";
import { IRegistersQueryApi } from "types/invoice";
import React, { useEffect, useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
// import { INVOICE_REGISTERS } from "modules/endpoints";
import { useFetch } from "hooks";
import { checkFetchResponse, openNotification } from "modules/common";
import { invoicesActions } from "redux/actions/invoices";
import scrollIntoView from "scroll-into-view";
import moment from "moment";
import { getScrollPaginationTable } from "modules/utils";
import { IRegistersTable } from "api/invoice/types";
import { invoiceApi } from "api/invoice/api";

export const RegisterContainer: React.FC = () => {
  const dispatch = useDispatch();
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const stateInvoices = useSelector((state: IRootState) => state.invoices);
  const [scroll, setScroll] = useState(undefined as number | undefined);

  // const [statusFilter, setStatusFilter] = useState([] as string[]);
  // const { response: registersResponse, performFetch: registersPerformFetch } =
  //   useFetch(INVOICE_REGISTERS);
  const {
    data: registers,
    isFetching: loadingRegisters,
    refetch: registersPerformFetch,
  } = invoiceApi.endpoints.getRegisters.useQuery({
    supplierId: currentSupplier.id,
    dateFrom:
      stateInvoices.periodRegisters.startDate.moment.format("YYYY-MM-DD"),
    dateTo: stateInvoices.periodRegisters.endDate.moment.format("YYYY-MM-DD"),
  });

  useEffect(() => {
    if (stateInvoices.reLoadRegisters) {
      registersPerformFetch();
      dispatch(invoicesActions.reLoadRegisters(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateInvoices.reLoadRegisters]);

  useEffect(() => {
    if (registers) {
      setScroll(
        getScrollPaginationTable("col-registers", "register-list").scroll
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [registers]);

  useEffect(() => {
    const scrollElement = document
      .getElementById("register-list")
      ?.querySelectorAll(
        "[data-row-key='" + stateInvoices.selectedRowRegistersKey + "']"
      )[0];
    //@ts-ignore
    scrollIntoView(scrollElement, {
      align: {
        top: 0.5,
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateInvoices.selectedRowRegistersKey]);

  // const refreshTableRegisters = useCallback(() => {
  //   if (currentSupplier.id !== "") {
  //     dispatch(invoicesActions.loadingRegisters(true));
  //     const queryApi = {
  //       supplierId: currentSupplier.id,
  //       dateFrom:
  //         stateInvoices.periodRegisters.startDate.moment.format("YYYY-MM-DD"),
  //       dateTo:
  //         stateInvoices.periodRegisters.endDate.moment.format("YYYY-MM-DD"),
  //     } as IRegistersQueryApi;
  //     registersPerformFetch({
  //       query: queryApi,
  //     });
  //   }
  // }, [
  //   currentSupplier.id,
  //   dispatch,
  //   registersPerformFetch,
  //   stateInvoices.periodRegisters.endDate.moment,
  //   stateInvoices.periodRegisters.startDate.moment,
  // ]);

  // const getRowData = (element: IRegisterHeaderApi) => {
  //   return {
  //     key: element.id,
  //     id: element.id,
  //     number: element.number,
  //     date: moment(element.date, moment.ISO_8601).format("DD.MM.YYYY"),
  //     status: element.status,
  //     completed: element.completed,
  //     numberDocuments: element.numberDocuments,
  //     errors: element.errors,
  //     dateStart: element.dateStart
  //       ? moment(element.dateStart, moment.ISO_8601).format("DD.MM.YYYY")
  //       : "",
  //     percentReady:
  //       Math.round((element.completed / element.numberDocuments) * 100) + "%",
  //     editable: element.editable,
  //     // items: element.items
  //   } as IRegistersResponse;
  // };

  // const getTableContent = (data: IRegisterHeaderApi[]) => {
  //   const tableContent: IRegistersResponse[] = [];
  //   let filterStatus: string[] = [];
  //   data.forEach((element: IRegisterHeaderApi, index) => {
  //     tableContent.push(getRowData(element));

  //     //ЗАПОЛНЯЕМ ФИЛЬТРЫ
  //     if (!filterStatus.includes(element.status)) {
  //       filterStatus.push(element.status);
  //     }
  //   });
  //   return { tableContent: tableContent, filter: { status: filterStatus } };
  // };

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(registersResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(invoicesActions.loadingRegisters(false));
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const data = getTableContent(checkResult.data as IRegisterHeaderApi[]);
  //   dispatch(invoicesActions.setRegisters(data.tableContent));
  //   setStatusFilter(data.filter.status);
  //   dispatch(invoicesActions.loadingRegisters(false));
  //   setScroll(
  //     getScrollPaginationTable("col-registers", "register-list").scroll
  //   );
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [registersResponse]);

  const rowOnClick = useCallback(
    (record: IRegistersTable, rowIndex: number) => {
      dispatch(invoicesActions.setSelectedRowKeyRegisters(record.key));
      dispatch(invoicesActions.createRegister(false));
      dispatch(invoicesActions.showInvoiceData(false));
      dispatch(invoicesActions.showRegisterData(true));
      // dispatch(invoicesActions.getRegisterData(record.id));
    },
    [dispatch]
  );

  const createRegister = useCallback(() => {
    dispatch(invoicesActions.showInvoiceData(false));
    dispatch(invoicesActions.loadNewRegisterData([]));
    dispatch(invoicesActions.createRegister(true));
    dispatch(invoicesActions.showRegisterData(true));
    // dispatch(invoicesActions.loadRegisterData(null))
  }, [dispatch]);

  const chgCollapse = useCallback(() => {
    dispatch(
      invoicesActions.setCollapseRegisters(!stateInvoices.collapseRegisters)
    );
  }, [dispatch, stateInvoices.collapseRegisters]);

  // const refreshTbls = useCallback(() => {
  //   registersPerformFetch()
  // }, [dispatch]);

  return (
    <Register
      registers={registers ? registers.tableContent : []}
      loading={loadingRegisters}
      rowOnClick={rowOnClick}
      selectedRowKey={stateInvoices.selectedRowRegistersKey}
      createRegister={createRegister}
      chgCollapse={chgCollapse}
      scroll={scroll}
      refreshTbls={registersPerformFetch}
      statusFilter={registers ? registers.filter.status : []}
    />
  );
};
