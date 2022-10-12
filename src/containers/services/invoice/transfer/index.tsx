import { invoiceApi } from "api/invoice/api";
import { IRegisterItemsData } from "api/invoice/types";
import { TransferComponent } from "components/services/invoice/transfer";
import { openNotification } from "modules/common";
import React, { Fragment, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { invoicesActions } from "redux/actions/invoices";
import { IRootState } from "redux/reducers/state";

export const TransferContainer: React.FC = () => {
  const dispatch = useDispatch();
  const stateInvoices = useSelector((state: IRootState) => state.invoices);

  const [addNewRegisterData] =
    invoiceApi.endpoints.addNewRegisterData.useMutation();

  const addInvoicesRowsRegister = useCallback(async () => {
    if (stateInvoices.selectedRowInvoicesForNewRegisterData.length === 0) {
      openNotification(
        "error",
        "Ошибка",
        "Не выбраны приходные накладные для добавление в реестр"
      );
      return;
    }

    dispatch(invoicesActions.loadingRegister(true));
    try {
      await addNewRegisterData({
        registerId: stateInvoices.selectedRowRegistersKey
          ? stateInvoices.selectedRowRegistersKey
          : "new",
        // invoicesId: record.id,
        invoicesId: stateInvoices.selectedRowInvoicesForNewRegisterData
          .map((i: IRegisterItemsData) => i.invoiceId)
          .join(","),
        newData: stateInvoices.selectedRowInvoicesForNewRegisterData,
      }).unwrap();
    } finally {
      dispatch(invoicesActions.loadingRegister(false));
    }

    // dispatch(invoicesActions.addNewRegisterData(stateInvoices.selectedRowInvoicesForNewRegisterData))
  }, [
    addNewRegisterData,
    dispatch,
    stateInvoices.selectedRowInvoicesForNewRegisterData,
    stateInvoices.selectedRowRegistersKey,
  ]);

  return (
    <Fragment>
      {(stateInvoices.createRegister || stateInvoices.editRegister) && (
        <TransferComponent addInvoicesRowsRegister={addInvoicesRowsRegister} />
      )}
    </Fragment>
  );
};
