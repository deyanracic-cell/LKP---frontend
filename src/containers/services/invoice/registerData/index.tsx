import React, { Fragment, useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { RegisterData } from "components/services/invoice/registerData";
import // IRegisterSaveRequest,
// IRegisterChgBodyApi,
// IRegisterItemsData,
// IRegisterStatusDataApi,
"types";
import { invoicesActions } from "redux/actions/invoices";
import { useFetch } from "hooks";
import // INVOICE_REGISTER_EDIT,
// INVOICE_REGISTER_SAVE,
"modules/endpoints";
import { checkFetchResponse, openNotification } from "modules/common";
import { printRegisterData } from "modules/print/register";
import scrollIntoView from "scroll-into-view";
import { invoiceApi } from "api/invoice/api";
import { IRegisterItemsData, IRegistersTable } from "api/invoice/types";
import {
  getTableRegisterContent,
  // getTableRegisterContent,
  // getTableRegisterContent,
  getTableRegistersHeaderContent,
} from "api/invoice/util";
import { useAppDispatch } from "redux/store";

export const RegisterDataContainer: React.FC = () => {
  const newDispatch = useAppDispatch();
  const stateInvoices = useSelector((state: IRootState) => state.invoices);
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const [data, setData] = useState(
    undefined as IRegisterItemsData[] | undefined
  );
  const [needPrintAfterSave, setNeedPrintAfterSave] = useState(false);
  const dispatch = useDispatch();
  const {
    data: registerData,
    isFetching: loadingRegister,
    refetch: updateRegisterData,
  } = invoiceApi.endpoints.getRegister.useQuery(
    stateInvoices.selectedRowRegistersKey,
    {
      skip: !stateInvoices.showRegisterData,
    }
  );

  // const {
  //   response: saveRegisterResponse,
  //   performFetch: saveRegisterPerformFetch,
  // } = useFetch(INVOICE_REGISTER_SAVE);

  const [saveRegisterPerformFetch] =
    invoiceApi.endpoints.saveRegister.useMutation();

  const [saveChgRegisterPerformFetch] =
    invoiceApi.endpoints.changeRegister.useMutation();

  // const {
  //   response: saveChgRegisterResponse,
  //   performFetch: saveChgRegisterPerformFetch,
  // } = useFetch(INVOICE_REGISTER_EDIT);

  useEffect(() => {
    if (stateInvoices.createRegister || stateInvoices.editRegister) {
      setData(
        stateInvoices.newRegisterData.length > 0
          ? stateInvoices.newRegisterData
          : undefined
      );
    } else {
      setData(registerData ? registerData.items : undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    stateInvoices.createRegister,
    stateInvoices.editRegister,
    stateInvoices.newRegisterData,
    registerData,
  ]);

  useEffect(() => {
    const scrollElement = document
      .getElementById("register-data")
      ?.querySelectorAll(
        "[data-row-key='" + stateInvoices.selectedRowRegisterItemsKey + "']"
      )[0];
    //@ts-ignore
    scrollIntoView(scrollElement, {
      align: {
        top: 0.5,
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, stateInvoices.selectedRowRegisterItemsKey]);

  const rowDelClick = useCallback(
    (record: IRegisterItemsData) => {
      dispatch(invoicesActions.delNewRegisterData(record));
    },
    [dispatch]
  );

  const cancelRegisterClick = useCallback(() => {
    dispatch(invoicesActions.loadNewRegisterData([]));
    // dispatch(invoicesActions.showRegisterData(false));
    // dispatch(invoicesActions.createRegister(false));
  }, [dispatch]);

  const cancelChgRegisterClick = useCallback(() => {
    updateRegisterData();
  }, [updateRegisterData]);

  const closeRegisterData = useCallback(() => {
    dispatch(invoicesActions.showInvoiceData(true));
    dispatch(invoicesActions.showRegisterData(false));
  }, [dispatch]);

  const printStateRegisterDataClick = () => {
    if (!registerData) {
      openNotification("error", "Ошибка", "Нет данных для печати!");
      return;
    }
    printRegisterData(
      registerData.items,
      registerData.number,
      registerData.date
    );
  };

  const sendNewRegisterClick = async () => {
    try {
      if (stateInvoices.newRegisterData.length === 0) {
        openNotification("error", "Ошибка", "Список документов пуст!");
        return;
      }
      dispatch(invoicesActions.loadingCommon(true));

      const response = await saveRegisterPerformFetch({
        supplierId: currentSupplier.id,
        items: stateInvoices.newRegisterData.map((i: IRegisterItemsData) => ({
          invoiceId: i.invoiceId,
        })),
      }).unwrap();

      const registerHeaderContent = getTableRegistersHeaderContent(response);

      newDispatch(
        invoiceApi.util.updateQueryData(
          "getRegisters",
          {
            supplierId: currentSupplier.id,
            dateFrom:
              stateInvoices.periodRegisters.startDate.moment.format(
                "YYYY-MM-DD"
              ),
            dateTo:
              stateInvoices.periodRegisters.endDate.moment.format("YYYY-MM-DD"),
          },
          (draft) => {
            // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
            draft.tableContent.push(registerHeaderContent);
          }
        )
      );
      // const registerContent = getTableRegisterContent(response);

      // newDispatch(
      //   invoiceApi.util.updateQueryData(
      //     "getRegister",
      //     registerContent.id,
      //     (draft) => {
      //       // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
      //       draft = registerContent;
      //     }
      //   )
      // );

      // dispatch(
      //   invoicesActions.afterSendNewRegister({
      //     id: response.data.id,
      //     needPrintAfterSave: needPrintAfterSave,
      //   })
      // );
      // let registerHeaderContent = getTableRegistersHeaderContent(registerData);
      // yield put(invoicesActions.loadRegisterData(registerContent));

      // dispatch(invoicesActions.addRegisters(registerHeaderContent));
      dispatch(invoicesActions.createRegister(false));
      dispatch(invoicesActions.setSelectedRowKeyRegisters(response.key));

      if (needPrintAfterSave && registerData) {
        printRegisterData(
          registerData.items,
          registerData.number,
          registerData.date
        );
      }
      openNotification("success", "Готово", "Данные реестра сохранены!");
      // dispatch(invoicesActions.loadingCommon(false));
      // dispatch(invoicesActions.reLoadInvoices(true));
    } finally {
      dispatch(invoicesActions.loadingCommon(false));
    }
  };

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(saveRegisterResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(invoicesActions.loadingCommon(false));
  //     openNotification(
  //       "error",
  //       "Ошибка при создании реестра",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const data = checkResult.data as IRegisterStatusDataApi;
  //   dispatch(
  //     invoicesActions.afterSendNewRegister({
  //       id: data.id,
  //       needPrintAfterSave: needPrintAfterSave,
  //     })
  //   );
  //   dispatch(invoicesActions.loadingCommon(false));
  //   dispatch(invoicesActions.reLoadInvoices(true));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [saveRegisterResponse]);

  const sendChgRegisterClick = async () => {
    try {
      if (stateInvoices.newRegisterData.length === 0 || !registerData) {
        openNotification("error", "Ошибка", "Список документов пуст!");
        return;
      }
      dispatch(invoicesActions.loadingCommon(true));

      const response = await saveChgRegisterPerformFetch({
        id: registerData.id,
        body: {
          items: stateInvoices.newRegisterData.map((i: IRegisterItemsData) => ({
            invoiceId: i.invoiceId,
          })),
        },
      }).unwrap();
      // dispatch(invoicesActions.reLoadInvoices(true));
      const registerHeaderContent = getTableRegistersHeaderContent(response);
      // yield put(invoicesActions.loadRegisterData(registerContent));
      dispatch(invoicesActions.editRegister(registerHeaderContent.editable));

      newDispatch(
        invoiceApi.util.updateQueryData(
          "getRegisters",
          {
            supplierId: currentSupplier.id,
            dateFrom:
              stateInvoices.periodRegisters.startDate.moment.format(
                "YYYY-MM-DD"
              ),
            dateTo:
              stateInvoices.periodRegisters.endDate.moment.format("YYYY-MM-DD"),
          },
          (draft) => {
            // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
            const index = draft.tableContent.findIndex(
              (register) => register.id === registerHeaderContent.id
            );
            if (index > -1) {
              draft.tableContent[index] = Object.assign(
                {},
                registerHeaderContent
              );
            }
          }
        )
      );
      openNotification("success", "Готово", "Данные реестра сохранены!");
    } finally {
      dispatch(invoicesActions.loadingCommon(false));
    }
  };

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(saveChgRegisterResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(invoicesActions.loadingCommon(false));
  //     openNotification(
  //       "error",
  //       "Ошибка при редактировании реестра",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const data = checkResult.data as IRegisterStatusDataApi;
  //   dispatch(invoicesActions.afterSendChgRegister(data.id));
  //   dispatch(invoicesActions.loadingCommon(false));
  //   dispatch(invoicesActions.reLoadInvoices(true));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [saveChgRegisterResponse]);

  const showInvoiceInfo = useCallback(
    (record: IRegisterItemsData) => {
      dispatch(invoicesActions.setSelectedRowKeyInvoices(record.invoiceId));
      // dispatch(invoicesActions.getInvoiceData(record.invoiceId));
      dispatch(invoicesActions.showModalInvoiceData(true));
    },
    [dispatch]
  );

  return (
    <Fragment>
      {stateInvoices.showRegisterData && (
        <RegisterData
          createRegister={stateInvoices.createRegister}
          editRegister={stateInvoices.editRegister}
          loading={loadingRegister}
          data={data}
          rowDelClick={rowDelClick}
          cancelRegisterClick={cancelRegisterClick}
          sendNewRegisterClick={sendNewRegisterClick}
          printStateRegisterDataClick={printStateRegisterDataClick}
          setNeedPrintAfterSave={setNeedPrintAfterSave}
          cancelChgRegisterClick={cancelChgRegisterClick}
          sendChgRegisterClick={sendChgRegisterClick}
          closeRegisterData={closeRegisterData}
          showInvoiceInfo={showInvoiceInfo}
        />
      )}
    </Fragment>
  );
};
