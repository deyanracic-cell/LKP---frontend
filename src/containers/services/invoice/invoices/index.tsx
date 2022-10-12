import { Invoices } from "components/services/invoice/invoices";
import {
  IInvoicesFiltersApi,
  IInvoicesFiltersQueryApi,
  // IInvoicesQueryApi,
  IInvoicesTableFilters,
  // IRegisterItemsData,
} from "types/invoice";
import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useFetch } from "hooks";
import { INVOICE_INVOICES_FILTERS } from "modules/endpoints";
import { checkFetchResponse, openNotification } from "modules/common";
import { invoicesActions } from "redux/actions/invoices";
import moment from "moment";
import { emptyDate } from "modules/undersupply";
import {
  IInvoicesApi,
  IInvoicesRequest,
  IInvoicesResponse,
  IRegisterItemsData,
} from "api/invoice/types";
import { invoiceApi } from "api/invoice/api";

export const InvoicesContainer: React.FC = () => {
  const dispatch = useDispatch();
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const stateInvoices = useSelector((state: IRootState) => state.invoices);

  // const [loading, setLoading] = useState(false);

  const [paramsPagination, setParamsPagination] = useState({
    offset: 0,
    limit: 1,
    params: false as
      | {
          filters: IInvoicesTableFilters | null;
          order: { field: string; dir: string } | null;
        }
      | false,
  });

  // const { response: invoicesResponse, performFetch: invoicesPerformFetch } =
  //   useFetch(INVOICE_INVOICES);

  const { data: invoices, isFetching: loadingInvoices } =
    invoiceApi.endpoints.getInvoices.useQuery({
      supplierId: currentSupplier.id,
      dateFrom: stateInvoices.period.startDate.moment.format("YYYY-MM-DD"),
      dateTo: stateInvoices.period.endDate.moment.format("YYYY-MM-DD"),
      paymentDateFrom: stateInvoices.paymentPeriod.startDate.moment
        ? stateInvoices.paymentPeriod.startDate.moment.format("YYYY-MM-DD")
        : emptyDate.dateString2,
      paymentDateTo: stateInvoices.paymentPeriod.endDate.moment
        ? stateInvoices.paymentPeriod.endDate.moment.format("YYYY-MM-DD")
        : emptyDate.dateString2,
      error: stateInvoices.errorsChk,
      offset: paramsPagination.offset,
      limit: paramsPagination.limit,
      sort:
        paramsPagination.params && paramsPagination.params.order
          ? paramsPagination.params.order.field + "+" + paramsPagination.params.order.dir
          : "",
      firms:
        paramsPagination.params &&
        paramsPagination.params.filters &&
        paramsPagination.params.filters.firm
          ? paramsPagination.params.filters.firm.join(",")
          : "",
      cities:
        paramsPagination.params &&
        paramsPagination.params.filters &&
        paramsPagination.params.filters.city
          ? paramsPagination.params.filters.city.join(",")
          : "",
      stores:
        paramsPagination.params &&
        paramsPagination.params.filters &&
        paramsPagination.params.filters.store
          ? paramsPagination.params.filters.store.join(",")
          : "",
      storeFormats:
        paramsPagination.params &&
        paramsPagination.params.filters &&
        paramsPagination.params.filters.storeFormat
          ? paramsPagination.params.filters.storeFormat.join(",")
          : "",
      storages:
        paramsPagination.params &&
        paramsPagination.params.filters &&
        paramsPagination.params.filters.storage
          ? paramsPagination.params.filters.storage.join(",")
          : "",
      errors:
        paramsPagination.params &&
        paramsPagination.params.filters &&
        paramsPagination.params.filters.errors
          ? paramsPagination.params.filters.errors.join(",")
          : "",
      statuses:
        paramsPagination.params &&
        paramsPagination.params.filters &&
        paramsPagination.params.filters.status
          ? paramsPagination.params.filters.status.join(",")
          : "",
    });

  const [addNewRegisterData] =
    invoiceApi.endpoints.addNewRegisterData.useMutation();
  const {
    response: invoicesFiltersResponse,
    performFetch: invoicesFiltersPerformFetch,
  } = useFetch(INVOICE_INVOICES_FILTERS);

  const [scroll, setScroll] = useState(10);
  // const [totalPages, setTotalPages] = useState(1);
  // const [pageSize, setPageSize] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  // const [filteredValue, setFilteredValue] = useState(
  //     null as null | IInvoicesTableFilters
  // )
  const [sortInfo, setSortInfo] = useState(null as null | any);

  useEffect(() => {
    if (stateInvoices.reLoadInvoices) {
      refreshTableInvoices();
      dispatch(invoicesActions.reLoadInvoices(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateInvoices.reLoadInvoices]);

  const refreshPageSizeScroll = useCallback(() => {
    const divCom = document.getElementsByClassName("col-invoices")[0];
    const divTbl = document.getElementById("invoice-table");
    let yDivComm = 0;
    let tHeaderBottom = 0;
    let yDivPag = 0;
    let divPag;
    if (divCom) {
      if (divTbl) {
        const tHeader = divTbl.getElementsByClassName("ant-table-thead")[0];
        if (tHeader) {
          tHeaderBottom = tHeader.getBoundingClientRect().height;
        }
        divPag = divCom.getElementsByClassName("ant-table-pagination")[0];
        if (divPag) {
          yDivPag = divPag.getBoundingClientRect().height;
        } else {
          yDivPag = 56;
        }
      }
      yDivComm = divCom.getBoundingClientRect().height;
    }
    const heightScroll = yDivComm - tHeaderBottom - yDivPag - 5;
    const page = Math.floor(heightScroll / 39);

    // setPageSize(page);
    // setParams(Object.assign(params, {limit: page}))
    setScroll(heightScroll);
    return { pageSize: page, scroll: heightScroll };
  }, []);

  useEffect(() => {
    if (!stateInvoices.reLoadInvoices) {
      const page = refreshPageSizeScroll().pageSize;

      const params = {
        filters: stateInvoices.invoicesFiltersValue,
        order: null as { field: string; dir: string } | null,
      };

      if (sortInfo) {
        params.order = {
          field: sortInfo.field,
          dir: sortInfo.order === "ascend" ? "asc" : "desc",
        };
      }
      let indexTr = 0;
      if (stateInvoices.selectedRowInvoicesKey) {
        const trs = document
          .getElementById("invoice-table")
          ?.querySelectorAll("tbody tr[data-row-key]");
        trs?.forEach((tr: any, index: number) => {
          if (tr.dataset.rowKey === stateInvoices.selectedRowInvoicesKey) {
            indexTr = index;
          }
        });
      }
      const indexElement =
        currentPage * paramsPagination.limit - paramsPagination.limit + indexTr;
      const offset = Math.floor(indexElement / page) * page;
      setCurrentPage(indexElement ? Math.ceil(indexElement / page) : 1);

      setParamsPagination({ offset: offset, limit: page, params: params });
      // refreshTablePageInvoices(offset, page, params);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateInvoices.collapseRegisters]);

  const refreshTableInvoices = () => {
    dispatch(invoicesActions.setInvoicesFiltersLoading(true));
    const queryParams = {
      supplierId: currentSupplier.id,
      dateFrom: stateInvoices.period.startDate.moment.format("YYYY-MM-DD"),
      dateTo: stateInvoices.period.endDate.moment.format("YYYY-MM-DD"),
      error: stateInvoices.errorsChk,
    } as IInvoicesFiltersQueryApi;
    invoicesFiltersPerformFetch({
      query: queryParams,
    });

    const page = refreshPageSizeScroll().pageSize;
    dispatch(invoicesActions.setInvoicesFiltersValue(null));
    // setFilteredValue(null)
    setSortInfo(null);
    setCurrentPage(1);
    // refreshTablePageInvoices(0, page, false);

    setParamsPagination({ offset: 0, limit: page, params: false });
  };

  // const refreshTablePageInvoices = useCallback(
  //   (
  //     offset: any,
  //     limit: any,
  //     params:
  //       | {
  //           filters: IInvoicesTableFilters | null;
  //           order: { field: string; dir: string } | null;
  //         }
  //       | false
  //   ) => {
  //     if (currentSupplier.id !== "") {
  //       setLoading(true);
  //       const query = {
  //         supplierId: currentSupplier.id,
  //         dateFrom: stateInvoices.period.startDate.moment.format("YYYY-MM-DD"),
  //         dateTo: stateInvoices.period.endDate.moment.format("YYYY-MM-DD"),
  //         paymentDateFrom: stateInvoices.paymentPeriod.startDate.moment
  //           ? stateInvoices.paymentPeriod.startDate.moment.format("YYYY-MM-DD")
  //           : emptyDate.dateString2,
  //         paymentDateTo: stateInvoices.paymentPeriod.endDate.moment
  //           ? stateInvoices.paymentPeriod.endDate.moment.format("YYYY-MM-DD")
  //           : emptyDate.dateString2,
  //         error: stateInvoices.errorsChk,
  //         offset: offset,
  //         limit: limit,
  //         sort:
  //           params && params.order
  //             ? params.order.field + "+" + params.order.dir
  //             : "",
  //         firms:
  //           params && params.filters && params.filters.firm
  //             ? params.filters.firm.join(",")
  //             : "",
  //         cities:
  //           params && params.filters && params.filters.city
  //             ? params.filters.city.join(",")
  //             : "",
  //         stores:
  //           params && params.filters && params.filters.store
  //             ? params.filters.store.join(",")
  //             : "",
  //         storeFormats:
  //           params && params.filters && params.filters.storeFormat
  //             ? params.filters.storeFormat.join(",")
  //             : "",
  //         storages:
  //           params && params.filters && params.filters.storage
  //             ? params.filters.storage.join(",")
  //             : "",
  //         errors:
  //           params && params.filters && params.filters.errors
  //             ? params.filters.errors.join(",")
  //             : "",
  //         statuses:
  //           params && params.filters && params.filters.status
  //             ? params.filters.status.join(",")
  //             : "",
  //       } as IInvoicesRequest;
  //       invoicesPerformFetch({
  //         query: query,
  //       });
  //     }
  //   },
  //   [
  //     currentSupplier.id,
  //     invoicesPerformFetch,
  //     stateInvoices.errorsChk,
  //     stateInvoices.period.endDate.moment,
  //     stateInvoices.period.startDate.moment,
  //     stateInvoices.paymentPeriod.endDate.moment,
  //     stateInvoices.paymentPeriod.startDate.moment,
  //   ]
  // );

  const handleChange = (
    pagination: any,
    filters: IInvoicesTableFilters,
    sorter: any
  ) => {
    const offset =
      pagination.current * pagination.pageSize - pagination.pageSize;
    const limit = pagination.pageSize;
    setCurrentPage(pagination.current);
    // setFilteredValue(filters)
    dispatch(invoicesActions.setInvoicesFiltersValue(filters));
    setSortInfo(sorter);
    const params = {
      filters: filters,
      order: null as { field: string; dir: string } | null,
    };

    if (sorter.hasOwnProperty("column") && sorter.order) {
      params.order = {
        field: sorter.field,
        dir: sorter.order === "ascend" ? "asc" : "desc",
      };
    }

    setParamsPagination({ offset: offset, limit: limit, params: params });

    // refreshTablePageInvoices(offset, limit, params);
  };

  // const getRowData = (element: IInvoiceApi) => {
  //   const data: IInvoice = {
  //     key: element.id,
  //     id: element.id,
  //     number: element.number,
  //     date: moment(element.date, moment.ISO_8601).format("DD.MM.YYYY"),
  //     fullDate: element.date,
  //     sum: element.sum,
  //     vatAmount: element.vatAmount,
  //     supplierInvoiceNumber: element.supplierInvoiceNumber,
  //     supplierInvoiceDate: moment(
  //       element.supplierInvoiceDate,
  //       moment.ISO_8601
  //     ).format("DD.MM.YYYY"),
  //     supplierInvoiceSum: element.supplierInvoiceSum,
  //     supplierInvoiceVatAmount: element.supplierInvoiceVatAmount,
  //     firm: element.firm,
  //     city: element.city,
  //     store: element.store,
  //     storeFormat: element.storeFormat,
  //     storage: element.storage,
  //     errors: element.errors,
  //     status: element.status,
  //     paymentOrders: element.paymentOrders,
  //     paymentSuspended: element.paymentSuspended,
  //     payer: element.payer,
  //     items: element.items,
  //     orderNumber: element.orderNumber,
  //     orderDate: element.orderDate?  moment(element.orderDate, moment.ISO_8601).format("DD.MM.YYYY") : '',
  //   };
  //   return data;
  // };

  // const getTableContent = (data: IInvoicesApi) => {
  //   const tableContent: IInvoice[] = [];
  //   data.invoices.forEach((element: IInvoiceApi, index) => {
  //     tableContent.push(getRowData(element));
  //   });
  //   return tableContent;
  // };

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(invoicesResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     setLoading(false);
  //     openNotification(
  //       "error",
  //       "Ошибка получения списка Приходных накладных",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const data = checkResult.data as IInvoicesApi;
  //   dispatch(invoicesActions.setInvoices(getTableContent(data)));
  //   setTotalPages(data.totalCount);
  //   setLoading(false);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [invoicesResponse]);

  useEffect(() => {
    const checkResult = checkFetchResponse(invoicesFiltersResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      dispatch(invoicesActions.setInvoicesFiltersLoading(false));
      openNotification(
        "error",
        "Ошибка получения фильтров",
        checkResult.message
      );
      return;
    }
    if (checkResult.data === undefined) return;
    const data = checkResult.data as IInvoicesFiltersApi;
    dispatch(invoicesActions.setInvoicesFilters({ ...data, loading: false }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invoicesFiltersResponse]);

  const addRowInvoiceRegisterItem = useCallback(
    (record: IInvoicesResponse) => {
      if (!record.paymentSuspended) {
        openNotification(
          "error",
          "Ошибка",
          "Пожалуйста, выберите для добавления в реестр Приходную накладную с ошибками!"
        );
        return false;
      }
      const index = stateInvoices.selectedRowInvoicesKeyForRegisterData.indexOf(
        record.key
      );
      const newArr = [...stateInvoices.selectedRowInvoicesKeyForRegisterData];
      const newData = {
        invoiceId: record.id,
        invoiceNumber: record.number,
        invoiceDate: record.fullDate,
        supplierInvoiceNumber: record.supplierInvoiceNumber,
        errors: record.paymentSuspended,
      } as IRegisterItemsData;
      if (index !== -1) {
        newArr.splice(index, 1);
        dispatch(
          invoicesActions.delSelectedRowInvoiceRegisterItemByIndex(index)
        );
      } else {
        if (
          stateInvoices.newRegisterData.some(
            (st: IRegisterItemsData) => st.invoiceId === newData.invoiceId
          )
        ) {
          openNotification("info", "Ошибка", "Документ уже добавлен в реестр");
          return;
        }
        dispatch(invoicesActions.addSelectedRowInvoiceRegisterItem(newData));
        newArr.push(record.key);
      }
      dispatch(
        invoicesActions.setSelectedRowKeyInvoicesForRegisterData(newArr)
      );
    },
    [
      dispatch,
      stateInvoices.newRegisterData,
      stateInvoices.selectedRowInvoicesKeyForRegisterData,
    ]
  );

  const rowOnClick = useCallback(
    (record: IInvoicesResponse, rowIndex: number) => {
      // console.log('on')
      if (stateInvoices.createRegister || stateInvoices.editRegister) {
        addRowInvoiceRegisterItem(record);
      } else {
        //режим просмотра ТТН
        dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key));
        dispatch(invoicesActions.showRegisterData(false));
        dispatch(invoicesActions.showInvoiceData(true));
        // dispatch(invoicesActions.getInvoiceData(record.id));
      }
    },
    [
      addRowInvoiceRegisterItem,
      dispatch,
      stateInvoices.createRegister,
      stateInvoices.editRegister,
    ]
  );

  const rowOnDoubleClick = useCallback(
    async (record: IInvoicesResponse) => {
      // console.log('dbl')
      if (stateInvoices.createRegister || stateInvoices.editRegister) {
        if (!record.paymentSuspended) {
          openNotification(
            "error",
            "Ошибка",
            "Пожалуйста, выберите для добавления в реестр Приходную накладную с ошибками!"
          );
          return false;
        }
        const newData = {
          invoiceId: record.id,
          invoiceNumber: record.number,
          invoiceDate: record.fullDate,
          supplierInvoiceNumber: record.supplierInvoiceNumber,
          errors: record.paymentSuspended,
        } as IRegisterItemsData;
        if (
          stateInvoices.newRegisterData.some(
            (st: IRegisterItemsData) => st.invoiceId === newData.invoiceId
          )
        ) {
          openNotification("info", "Ошибка", "Документ уже добавлен в реестр");
          return;
        }
        dispatch(invoicesActions.loadingRegister(true));
        try {
          await addNewRegisterData({
            registerId: stateInvoices.selectedRowRegistersKey
              ? stateInvoices.selectedRowRegistersKey
              : "new",
            invoicesId: record.id,
            newData: [newData],
          }).unwrap();
        } finally {
          dispatch(invoicesActions.loadingRegister(false));
        }

        // dispatch(invoicesActions.addNewRegisterData([newData]));
      }
    },
    [
      addNewRegisterData,
      dispatch,
      stateInvoices.createRegister,
      stateInvoices.editRegister,
      stateInvoices.newRegisterData,
      stateInvoices.selectedRowRegistersKey,
    ]
  );

  const rowInfoClick = useCallback(
    (record: IInvoicesResponse) => {
      // dispatch(invoicesActions.getInvoiceData(record.id));
      dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key));
      if (stateInvoices.createRegister || stateInvoices.editRegister) {
        dispatch(invoicesActions.showModalInvoiceData(true));
      } else {
        dispatch(invoicesActions.showRegisterData(false));
        dispatch(invoicesActions.showInvoiceData(true));
      }
    },
    [dispatch, stateInvoices.createRegister, stateInvoices.editRegister]
  );

  const setPageSize = useCallback(
    (page: number) => {
      setParamsPagination(Object.assign(paramsPagination, { limit: page }));
    },
    [paramsPagination]
  );

  return (
    <Invoices
      invoices={invoices ? invoices.tableContent : []}
      invoicesFilters={stateInvoices.invoicesFilters}
      rowOnClick={rowOnClick}
      rowOnDoubleClick={rowOnDoubleClick}
      loading={loadingInvoices}
      selectedRowKey={stateInvoices.selectedRowInvoicesKey}
      selectedRowKeyForRegisterData={
        stateInvoices.selectedRowInvoicesKeyForRegisterData
      }
      createRegister={stateInvoices.createRegister}
      editRegister={stateInvoices.editRegister}
      scroll={scroll}
      totalPages={invoices ? invoices.totalPages : 0}
      handleChange={handleChange}
      pageSize={paramsPagination.limit}
      setPageSize={setPageSize}
      filteredValue={stateInvoices.invoicesFiltersValue}
      sortInfo={sortInfo}
      rowInfoClick={rowInfoClick}
      currentPage={currentPage}
      // setCurrentPage={setCurrentPage}
    />
  );
};
