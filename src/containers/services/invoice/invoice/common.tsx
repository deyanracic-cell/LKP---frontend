import { Invoice } from "components/services/invoice/invoice";
import { downloadExcel } from "containers/main/excel";
import { openNotification } from "modules/common";
import React, {  useCallback} from "react";
import { useDispatch, useSelector } from "react-redux";
import { invoicesActions } from "redux/actions/invoices";
import { IRootState } from "redux/reducers/state";
import { ICommonInvoiceProps } from "types";
import { invoiceApi } from "api/invoice/api";

export const InvoiceCommonContainer: React.FC<ICommonInvoiceProps> = (props) => {
  const stateInvoices = useSelector((state: IRootState) => state.invoices);
  const dispatch = useDispatch();

  const [excelInvoicesDownloadPerformFetch] =
    invoiceApi.endpoints.getExcelInvoice.useLazyQuery();

  const excelInvoice = useCallback(async (invoiceId: string, title: string) => {
    // if(!invoiceId){
    //   openNotification("error", "Ошибка", "Не выбрана приходная накладная");
    //   return;
    // }
    try {
      dispatch(invoicesActions.loadingCommon(true));
      const response = await excelInvoicesDownloadPerformFetch(invoiceId).unwrap();
      downloadExcel(
        response.data,
        `СчетФактура_${title}.xlsx`,
        () => dispatch(invoicesActions.loadingCommon(false))
      );
    } finally {
      dispatch(invoicesActions.loadingCommon(false));
    }
  }, [
  ]);

  return  <Invoice
          visible={props.visible}
          invoiceId={props.invoiceId}
          divId={props.divId}
          closeInvoiceData={props.closeInvoiceData}
          scroll={props.scroll}
          excelInvoice={excelInvoice}
        />
};
