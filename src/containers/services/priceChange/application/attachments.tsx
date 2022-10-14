import React, { useCallback, useEffect, useState } from "react";
import {  UploadCustomRequestType } from "types";
import { checkFetchResponse, openNotification } from "modules/common";
import { useFetch } from "hooks";
import {
  // APPLICATION_DEL_ATTACHMENT,
  // APPLICATION_GET_ATTACHMENTS,
  // APPLICATION_POST_ATTACHMENT,
} from "modules/endpoints";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { AttachmentsComponent } from "components/services/priceChange/application/attachments";
import { priceChangeActions } from "redux/actions";
import { fileToBase64 } from "containers/main/excel";
import { priceChangeApi } from "api/priceChange/api";

export const AttachmentsContainer: React.FC = () => {
  const dispatch = useDispatch();
  const userUuid = useSelector((state: IRootState) => state.user.uuid);
  // const currentSupplier = useSelector(
  //   (state: IRootState) => state.user.currentSupplier
  // );
  const priceChangeState = useSelector(
    (state: IRootState) => state.priceChange
  );

  const [attachmentsDelPerformFetch] =
    priceChangeApi.endpoints.delAttachment.useMutation();

    const [attachmentsPostPerformFetch] =
      priceChangeApi.endpoints.postAttachment.useMutation();

  // const [tableAttachments, setTableAttachments] = useState(
  //   [] as IAttachmentsData[]
  // );

  // const {
  //   response: attachmentsResponse,
  //   performFetch: attachmentsPerformFetch,
  // } = useFetch(APPLICATION_GET_ATTACHMENTS);

  // const {
  //   response: attachmentsDelResponse,
  //   performFetch: attachmentsDelPerformFetch,
  // } = useFetch(APPLICATION_DEL_ATTACHMENT);

  // const {
  //   response: attachmentsPostResponse,
  //   performFetch: attachmentsPostPerformFetch,
  // } = useFetch(APPLICATION_POST_ATTACHMENT);

  // useEffect(() => {
  //   if (priceChangeState.viewApplicationAdd) {
  //     dispatch(priceChangeActions.loadingApplicationModal(true));
  //     if (priceChangeState.editApplicationId) {
  //       attachmentsPerformFetch({
  //         parameters: { applicationId: priceChangeState.editApplicationId },
  //       });
  //     }
  //   }
  // }, [currentSupplier, priceChangeState.viewApplicationAdd, priceChangeState.waresGroup, priceChangeState.editApplicationId, attachmentsPerformFetch, dispatch]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(attachmentsResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification(
  //       "error",
  //       "Ошибка получения списка файлов",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   setTableAttachments(checkResult.data);
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [attachmentsResponse]);

  const uploadFile = async (options: UploadCustomRequestType) => {
    const { file } = options;
    await fileToBase64(file)
      .then(async (fileBase64: string | unknown) => {
        if (typeof fileBase64 !== "string") return;
        const k = "base64,";
        const i = fileBase64.indexOf(k);
        if (i === -1) return;
        const b = file.name.lastIndexOf(".");
        
        dispatch(priceChangeActions.loadingApplicationModal(true));
        try {
          await attachmentsPostPerformFetch({
            applicationId: priceChangeState.editApplicationId,
            name: file.name.slice(0, b),
            extension: file.name.slice(b + 1),
            data: fileBase64.slice(i + k.length),
            userUuid: userUuid,

          }).unwrap();
          openNotification("success", "Готово", "Файл загружен");
        } finally {
          dispatch(priceChangeActions.loadingApplicationModal(false));
        }
      })
      .catch((e) => {
        dispatch(priceChangeActions.loadingApplicationModal(false));
        openNotification("error", "Ошибка", e);
      });
  };

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(attachmentsPostResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const result = checkResult.data as IAttachmentsData[];
  //   setTableAttachments(tableAttachments.concat(result));
  //   openNotification("success", "Готово", "Файл загружен");
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [attachmentsPostResponse]);

  const deleteFile = useCallback(
    async(fileId: string) => {
        
      dispatch(priceChangeActions.loadingApplicationModal(true));
      try {
        await attachmentsDelPerformFetch({
          applicationId: priceChangeState.editApplicationId,
          fileId: fileId,

        }).unwrap();
        openNotification("success", "Готово", "Файл удален");
      } finally {
        dispatch(priceChangeActions.loadingApplicationModal(false));
      }
    },
    [attachmentsDelPerformFetch, dispatch, priceChangeState.editApplicationId]
  );

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(attachmentsDelResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   setTableAttachments(
  //     tableAttachments.filter((i) => i.id !== checkResult.data.id)
  //   );
  //   openNotification("success", "Готово", "Файл удален");
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [attachmentsDelResponse]);

  return (
    <AttachmentsComponent
      applicationId={priceChangeState.editApplicationId}
      visible={priceChangeState.viewApplicationAdd}
      // data={tableAttachments}
      uploadFile={uploadFile}
      deleteFile={deleteFile}
    />
  );
};
