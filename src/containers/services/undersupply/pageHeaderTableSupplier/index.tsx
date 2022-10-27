import React, { useCallback, useEffect, useState } from "react";
import { PageHeaderTableSupplierForm } from "components/services/undersupply/pageHeaderTableSupplier";
import {
  PageHeaderTableSupplierContainerPropsType,
  UploadCustomRequestType,
} from "types";
import { useDispatch } from "react-redux";
import { useFetch } from "hooks";
import {
  UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD,
  UNDERSUPPLY_EXCEL_UPLOAD,
} from "modules/endpoints";
import { checkFetchResponse, openNotification } from "modules/common";
import { undersupplyActions } from "redux/actions";
import {
  downloadBlobFile,
  excelMimeTypes,
  fileToBase64,
} from "containers/main/excel";

export const PageHeaderTableSupplierContainer: React.FC<
  PageHeaderTableSupplierContainerPropsType
> = (props) => {
  const dispatch = useDispatch();
  const [excelFetch, setExcelFetch] = useState(false);

  const {
    response: excelDownloadResponse,
    performFetch: excelDownloadPerformFetch,
  } = useFetch(UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD);
  const {
    response: excelUploadResponse,
    performFetch: excelUploadPerformFetch,
  } = useFetch(UNDERSUPPLY_EXCEL_UPLOAD);

  useEffect(() => {
    if (!excelFetch) return;
    const checkResult = checkFetchResponse(excelDownloadResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      dispatch(undersupplyActions.loading(false));
      openNotification("error", "Ошибка", checkResult.message);
      setExcelFetch(false);
      return;
    }
    if (checkResult.data === undefined) return;
    if (!checkResult.data) {
      dispatch(undersupplyActions.loading(false));
      openNotification("error", "Ошибка", "Нет данных для выгрузки");
      setExcelFetch(false);
      return;
    }
    downloadBlobFile(
      checkResult.data,
      `Недопоставки_${props.currentSupplier.value}.xlsx`,
      () => dispatch(undersupplyActions.loading(false))
    );
    setExcelFetch(false);
    // dispatch(undersupplyActions.loading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [excelDownloadResponse]);

  useEffect(() => {
    if (!excelFetch) return;
    const checkResult = checkFetchResponse(excelUploadResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      dispatch(undersupplyActions.loading(false));
      openNotification("error", "Ошибка", checkResult.message);
      setExcelFetch(false);
      return;
    }
    if (checkResult.data === undefined) return;
    props.refreshTableContent();
    openNotification("success", "Готово", "Файл загружен");
    setExcelFetch(false);
    // dispatch(undersupplyActions.loading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [excelUploadResponse]);

  const handleClickExcel = useCallback(
    (event: any) => {
      switch (event.key) {
        case "excelDownload":
          dispatch(undersupplyActions.loading(true));
          setExcelFetch(true);
          excelDownloadPerformFetch({
            parameters: {
              orderStatus: props.status.id,
              supplierCode: props.currentSupplier.id,
              storeCode: "null",
              itemCode: "null",
              orderNumber: "null",
              orderDate: "null",
            },
            contentType: excelMimeTypes[1],
          });
          break;
        default:
          break;
      }
    },
    [
      dispatch,
      excelDownloadPerformFetch,
      props.currentSupplier.id,
      props.status.id,
    ]
  );

  const beforeUpload = (file: any) => {
    const isExcel = excelMimeTypes.find((item) => item === file.type);
    if (isExcel === undefined) {
      openNotification("error", "Ошибка", "Указан некорректный формат файла.");
    }
    return isExcel;
  };

  const onChangeUpload = (info: any) => {
    info.fileList.length = 0;
  };

  const uploadExcel = async (options: UploadCustomRequestType) => {
    const { file } = options;
    await fileToBase64(file)
      .then(async (fileBase64: string | unknown) => {
        if (typeof fileBase64 !== "string") return;
        const k = "base64,";
        const i = fileBase64.indexOf(k);
        if (i === -1) return;
        dispatch(undersupplyActions.loading(true));
        setExcelFetch(true);
        excelUploadPerformFetch({
          data: {
            isSupplier: true,
            data: fileBase64.slice(i + k.length),
          },
        });
      })
      .catch((e) => {
        dispatch(undersupplyActions.loading(false));
        setExcelFetch(false);
        openNotification("error", "Ошибка", e);
      });
  };

  return (
    <PageHeaderTableSupplierForm
      setParametersVisible={props.setParametersVisible}
      refreshTableContent={props.refreshTableContent}
      handleClickExcel={handleClickExcel}
      beforeUpload={beforeUpload}
      onChangeUpload={onChangeUpload}
      uploadExcel={uploadExcel}
      excelMimeTypes={excelMimeTypes}
      excelSubMenuDisabled={props.status.id !== "undersupply"}
      user={props.user}
      instruction={props.instruction}
    />
  );
};
