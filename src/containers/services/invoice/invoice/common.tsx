import { Invoice } from "components/services/invoice/invoice";
import { downloadExcel } from "containers/main/excel";
import { checkFetchResponse, openNotification } from "modules/common";
import { INVOICE_EXCEL_DOWNLOAD } from "modules/endpoints/invoice";
import React, {  useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { invoicesActions } from "redux/actions/invoices";
import { IRootState } from "redux/reducers/state";
import { useFetch } from "hooks";
import { ICommonInvoiceProps } from "types";

export const InvoiceCommonContainer: React.FC<ICommonInvoiceProps> = (props) => {
  const stateInvoices = useSelector((state: IRootState) => state.invoices);
  const dispatch = useDispatch();

  const {
    response: excelInvoiceDownloadResponse,
    performFetch: excelInvoiceDownloadPerformFetch,
  } = useFetch(INVOICE_EXCEL_DOWNLOAD);
  const [excelFetch, setExcelFetch] = useState(false);

  const excelInvoice = useCallback(() => {
    if(!stateInvoices.invoiceData?.id){
      openNotification("error", "Ошибка", "Не выбрана приходная накладная");
      return;

    }
    setExcelFetch(true)
    excelInvoiceDownloadPerformFetch({parameters:{
      invoiceId: stateInvoices.invoiceData?.id,
    }});
  }, [excelInvoiceDownloadPerformFetch, stateInvoices.invoiceData?.id]);

  useEffect(() => {
    if (!excelFetch) return;
    const checkResult = checkFetchResponse(excelInvoiceDownloadResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      dispatch(invoicesActions.loadingCommon(false));
      openNotification("error", "Ошибка", checkResult.message);
      setExcelFetch(false)
      return;
    }
    if (checkResult.data === undefined) return;
    downloadExcel(
      checkResult.data,
      `СчетФактура_${stateInvoices.invoiceData?.number}.xlsx`,
      "invoicesDownloadExcel",
      ()=>dispatch(invoicesActions.loadingCommon(false))

    );
    setExcelFetch(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [excelInvoiceDownloadResponse]);

  return  <Invoice
          invoice={stateInvoices.invoiceData}
          loading={stateInvoices.loadingInvoice}
          divId={props.divId}
          closeInvoiceData={props.closeInvoiceData}
          scroll={props.scroll}
          excelInvoice={excelInvoice}
        />
};
