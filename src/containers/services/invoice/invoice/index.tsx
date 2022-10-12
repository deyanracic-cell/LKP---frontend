import { Invoice } from "components/services/invoice/invoice";
import { getScrollPaginationTable } from "modules/utils";
import React, { Fragment, useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { invoicesActions } from "redux/actions/invoices";
import { IRootState } from "redux/reducers/state";

export const InvoiceDataContainer: React.FC = () => {
  const stateInvoices = useSelector((state: IRootState) => state.invoices);
  const dispatch = useDispatch();
  const [scroll, setScroll] = useState(0);

  const closeInvoiceData = useCallback(() => {
    dispatch(invoicesActions.showInvoiceData(false));
    dispatch(invoicesActions.setSelectedRowKeyInvoices(""));
  }, [dispatch]);

  const divId = "invoice-data";
  useEffect(() => {
    if (stateInvoices.showInvoiceData) {
      const yScroll = getScrollPaginationTable(
        "",
        divId + "table",
        "div-after",
        divId
      ).scroll;
      if (yScroll) setScroll(yScroll);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    stateInvoices.showInvoiceData,
    // stateInvoices.invoiceData,
    stateInvoices.collapseRegisters,
  ]);

  return (
    <Fragment>
      {stateInvoices.showInvoiceData && (
        <Invoice
        visible= {stateInvoices.showInvoiceData}
        invoiceId={stateInvoices.selectedRowInvoicesKey}
          // invoice={stateInvoices.invoiceData}
          // loading={stateInvoices.loadingInvoice}
          divId={divId}
          closeInvoiceData={closeInvoiceData}
          scroll={scroll}
        />
      )}
    </Fragment>
  );
};
