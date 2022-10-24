import { Invoices } from "components/services/invoice/invoices";
import {
  IInvoice,
  IInvoiceApi,
  IInvoicesApi,
  IInvoicesFiltersApi,
  IInvoicesFiltersQueryApi,
  IInvoicesQueryApi,
  IInvoicesTableFilters,
  IInvoicesTableTextSearchFilters,
  IRegisterItemsData,
} from "types/invoice";
import React, { useState, useEffect, useCallback, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useFetch } from "hooks";
import { INVOICE_INVOICES, INVOICE_INVOICES_FILTERS } from "modules/endpoints";
import { checkFetchResponse, openNotification } from "modules/common";
import { invoicesActions } from "redux/actions/invoices";
import moment from "moment";
import { emptyDate } from "modules/undersupply";
import { Col, Space } from "antd";
import { TransferContainer } from "../transfer";

export const InvoicesContainer: React.FC = () => {
  const dispatch = useDispatch();
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const stateInvoices = useSelector((state: IRootState) => state.invoices);
  const stateCollapseRegister = useSelector(
    (state: IRootState) => state.invoices.collapseRegisters
  );

  const [loading, setLoading] = useState(false);

  const { response: invoicesResponse, performFetch: invoicesPerformFetch } =
    useFetch(INVOICE_INVOICES);

  const {
    response: invoicesFiltersResponse,
    performFetch: invoicesFiltersPerformFetch,
  } = useFetch(INVOICE_INVOICES_FILTERS);

  const [scroll, setScroll] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize, setPageSize] = useState(1);
  const [defaultPageSize, setDefaultPageSize] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(1);
  const [offset, setOffset] = useState(1);
  const [params, setParams] = useState(
    false as
      | {
          filters: IInvoicesTableFilters | null;
          order: { field: string; dir: string } | null;
        }
      | false
  );
  const [textSearchFilter, setTextSearchFilter] = useState(
    false as IInvoicesTableTextSearchFilters | false
  );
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

    setPageSize(page);
    setDefaultPageSize(page);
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
      const indexElement = currentPage * pageSize - pageSize + indexTr;
      const offset = Math.floor(indexElement / page) * page;
      setCurrentPage(indexElement ? Math.ceil(indexElement / page) : 1);
      refreshTablePageInvoices(offset, page, params, textSearchFilter);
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

    dispatch(invoicesActions.setSelectedRowInvoiceRegisterItem([]));
    dispatch(invoicesActions.setSelectedRowKeyInvoicesForRegisterData([]));
    // setFilteredValue(null)
    setSortInfo(null);
    setCurrentPage(1);
    refreshTablePageInvoices(0, page, false, false);
  };

  const refreshTablePageInvoices = useCallback(
    (
      offset: any,
      limit: any,
      params:
        | {
            filters: IInvoicesTableFilters | null;
            order: { field: string; dir: string } | null;
          }
        | false,
      paramsSearchText: IInvoicesTableTextSearchFilters | false
    ) => {
      if (currentSupplier.id !== "") {
        setLoading(true);
        setParams(params);
        setOffset(offset);
        setLimit(limit);
        setTextSearchFilter(paramsSearchText);
        const query = {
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
          offset: offset,
          limit: limit,
          sort:
            params && params.order
              ? params.order.field + "+" + params.order.dir
              : "",
          firms:
            params && params.filters && params.filters.firm
              ? params.filters.firm.join(",")
              : "",
          cities:
            params && params.filters && params.filters.city
              ? params.filters.city.join(",")
              : "",
          stores:
            params && params.filters && params.filters.store
              ? params.filters.store.join(",")
              : "",
          storeFormats:
            params && params.filters && params.filters.storeFormat
              ? params.filters.storeFormat.join(",")
              : "",
          storages:
            params && params.filters && params.filters.storage
              ? params.filters.storage.join(",")
              : "",
          errors:
            params && params.filters && params.filters.errors
              ? params.filters.errors.join(",")
              : "",
          statuses:
            params && params.filters && params.filters.status
              ? params.filters.status.join(",")
              : "",
          orderNumber:
            paramsSearchText && paramsSearchText && paramsSearchText.orderNumber
              ? paramsSearchText.orderNumber
              : "",
          supplierInvoiceNumber:
            paramsSearchText &&
            paramsSearchText &&
            paramsSearchText.supplierInvoiceNumber
              ? paramsSearchText.supplierInvoiceNumber
              : "",
          number:
            paramsSearchText && paramsSearchText && paramsSearchText.number
              ? paramsSearchText.number
              : "",
          sum:
            paramsSearchText && paramsSearchText && paramsSearchText.sum
              ? paramsSearchText.sum
              : "",
          supplierInvoiceSum:
            paramsSearchText &&
            paramsSearchText &&
            paramsSearchText.supplierInvoiceSum
              ? paramsSearchText.supplierInvoiceSum
              : "",
        } as IInvoicesQueryApi;
        invoicesPerformFetch({
          query: query,
        });
      }
    },
    [
      currentSupplier.id,
      invoicesPerformFetch,
      stateInvoices.errorsChk,
      stateInvoices.period.endDate.moment,
      stateInvoices.period.startDate.moment,
      stateInvoices.paymentPeriod.endDate.moment,
      stateInvoices.paymentPeriod.startDate.moment,
    ]
  );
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

    refreshTablePageInvoices(offset, limit, params, textSearchFilter);
  };

  const getRowData = (element: IInvoiceApi) => {
    const data: IInvoice = {
      key: element.id,
      id: element.id,
      number: element.number,
      date: moment(element.date, moment.ISO_8601).format("DD.MM.YYYY"),
      fullDate: element.date,
      sum: element.sum,
      vatAmount: element.vatAmount,
      supplierInvoiceNumber: element.supplierInvoiceNumber,
      supplierInvoiceDate: moment(
        element.supplierInvoiceDate,
        moment.ISO_8601
      ).format("DD.MM.YYYY"),
      supplierInvoiceSum: element.supplierInvoiceSum,
      supplierInvoiceVatAmount: element.supplierInvoiceVatAmount,
      firm: element.firm,
      city: element.city,
      store: element.store,
      storeFormat: element.storeFormat,
      storage: element.storage,
      errors: element.errors,
      status: element.status,
      paymentOrders: element.paymentOrders,
      paymentSuspended: element.paymentSuspended,
      payer: element.payer,
      items: element.items,
      orderNumber: element.orderNumber,
      orderDate: element.orderDate
        ? moment(element.orderDate, moment.ISO_8601).format("DD.MM.YYYY")
        : "",
    };
    return data;
  };

  const getTableContent = (data: IInvoicesApi) => {
    const tableContent: IInvoice[] = [];
    data.invoices.forEach((element: IInvoiceApi, index) => {
      tableContent.push(getRowData(element));
    });
    return tableContent;
  };

  useEffect(() => {
    const checkResult = checkFetchResponse(invoicesResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      setLoading(false);
      openNotification(
        "error",
        "Ошибка получения списка Приходных накладных",
        checkResult.message
      );
      return;
    }
    if (checkResult.data === undefined) return;
    const data = checkResult.data as IInvoicesApi;
    dispatch(invoicesActions.setInvoices(getTableContent(data)));
    setTotalPages(data.totalCount);
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invoicesResponse]);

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
    (record: IInvoice) => {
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
        dispatch(invoicesActions.delSelectedRowInvoiceRegisterItem(newData));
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
  const checkAllRow = useCallback(() => {
    const records = [...stateInvoices.invoices];

    const recordsWithoutError = records.filter(
      (record) => !record.paymentSuspended
    );
    if (recordsWithoutError.length) {
      openNotification(
        "error",
        "Ошибка",
        "Пожалуйста, выберите для добавления в реестр Приходную накладную с ошибками! Данные накладные не содержат ошибок: " +
          recordsWithoutError.map((record) => record.number)
      );
      return false;
    }
    dispatch(
      invoicesActions.setSelectedRowInvoiceRegisterItem(
        records.map(
          (record) =>
            ({
              invoiceId: record.id,
              invoiceNumber: record.number,
              invoiceDate: record.fullDate,
              supplierInvoiceNumber: record.supplierInvoiceNumber,
              errors: record.paymentSuspended,
            } as IRegisterItemsData)
        )
      )
    );
    dispatch(
      invoicesActions.setSelectedRowKeyInvoicesForRegisterData(
        records.map((record) => record.key)
      )
    );
  }, [dispatch, stateInvoices.invoices]);

  const rowOnClick = useCallback(
    (record: IInvoice, rowIndex: number) => {
      // console.log('on')
      if (stateInvoices.createRegister || stateInvoices.editRegister) {
        addRowInvoiceRegisterItem(record);
      } else {
        //режим просмотра ТТН
        dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key));
        dispatch(invoicesActions.showRegisterData(false));
        dispatch(invoicesActions.showInvoiceData(true));
        dispatch(invoicesActions.getInvoiceData(record.id));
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
    (record: IInvoice) => {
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
        dispatch(invoicesActions.addNewRegisterData([newData]));
      }
    },
    [
      dispatch,
      stateInvoices.createRegister,
      stateInvoices.editRegister,
      stateInvoices.newRegisterData,
    ]
  );

  const rowInfoClick = useCallback(
    (record: IInvoice) => {
      dispatch(invoicesActions.getInvoiceData(record.id));
      if (stateInvoices.createRegister || stateInvoices.editRegister) {
        dispatch(invoicesActions.showModalInvoiceData(true));
      } else {
        dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key));
        dispatch(invoicesActions.showRegisterData(false));
        dispatch(invoicesActions.showInvoiceData(true));
      }
    },
    [dispatch, stateInvoices.createRegister, stateInvoices.editRegister]
  );

  const confirmSearch = useCallback(
    (value: string, field: string) => {
      let newParams = Object.assign({}, textSearchFilter);
      if (!newParams) {
        newParams = {};
      }
      newParams = Object.assign(newParams, { [field]: value });

      refreshTablePageInvoices(offset, limit, params, newParams);
    },
    [limit, offset, params, refreshTablePageInvoices, textSearchFilter]
  );

  return (
    <Fragment>
      <Col
        flex="1 0 68%"
        className={
          stateCollapseRegister ? "col-invoices collapse" : "col-invoices"
        }
      >
        <Invoices
          invoices={stateInvoices.invoices}
          invoicesFilters={stateInvoices.invoicesFilters}
          rowOnClick={rowOnClick}
          rowOnDoubleClick={rowOnDoubleClick}
          loading={loading}
          selectedRowKey={stateInvoices.selectedRowInvoicesKey}
          selectedRowKeyForRegisterData={
            stateInvoices.selectedRowInvoicesKeyForRegisterData
          }
          createRegister={stateInvoices.createRegister}
          editRegister={stateInvoices.editRegister}
          scroll={scroll}
          totalPages={totalPages}
          handleChange={handleChange}
          pageSize={pageSize}
          defaultPageSize={defaultPageSize}
          setPageSize={setPageSize}
          filteredValue={stateInvoices.invoicesFiltersValue}
          sortInfo={sortInfo}
          rowInfoClick={rowInfoClick}
          currentPage={currentPage}
          confirmSearch={confirmSearch}
          textSearchFilter={textSearchFilter}
          checkAllRow={checkAllRow}
          // setCurrentPage={setCurrentPage}
        />
      </Col>
      <Col
        flex="1 0 2%"
        className={
          stateCollapseRegister ? "col-transfer collapse" : "col-transfer"
        }
      >
        <TransferContainer checkAllRow={checkAllRow} />
      </Col>
    </Fragment>
  );
};
