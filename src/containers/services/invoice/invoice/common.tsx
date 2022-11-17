import { Invoice } from "components/services/invoice/invoice";
import { downloadExcel } from "containers/main/excel";
import React, { useCallback } from "react";
import { invoicesActions } from "redux/actions/invoices";
import { ICommonInvoiceProps } from "types";
import { invoiceApi } from "api/invoice/api";
import { useAppDispatch } from "redux/store";

export const InvoiceCommonContainer: React.FC<ICommonInvoiceProps> = (
  props
) => {
  const dispatch = useAppDispatch();

  const [excelInvoicesDownloadPerformFetch] =
    invoiceApi.endpoints.getExcelInvoice.useLazyQuery();

  const excelInvoice = useCallback(async (invoiceId: string, title: string) => {
    // if(!invoiceId){
    //   openNotification("error", "Ошибка", "Не выбрана приходная накладная");
    //   return;
    // }
    try {
      dispatch(invoicesActions.loadingCommon(true));
      const response = await excelInvoicesDownloadPerformFetch(
        invoiceId
      ).unwrap();
      downloadExcel(response.data, `СчетФактура_${title}.xlsx`, () =>
        dispatch(invoicesActions.loadingCommon(false))
      );
    } finally {
      dispatch(invoicesActions.loadingCommon(false));
    }
  }, [dispatch, excelInvoicesDownloadPerformFetch]);

  return (
    <Invoice
      visible={props.visible}
      invoiceId={props.invoiceId}
      divId={props.divId}
      closeInvoiceData={props.closeInvoiceData}
      scroll={props.scroll}
      excelInvoice={excelInvoice}
    />
  );
};
