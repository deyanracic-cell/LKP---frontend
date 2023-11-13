import React, { Fragment, useCallback, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { FormSupplierComponent } from "components/services/formSupplier";
import { ProFormInstance } from "@ant-design/pro-components";
import { commonApi } from "api/common/api";
import { fileToBase64 } from "containers/main/excel";
import { openNotification } from "modules/common";
import { formSupplierApi } from "api/formSupplier/api";
import { UploadCustomRequestType } from "types";
import { UploadFile } from "antd/lib";

export const FromSupplierContainer: React.FC = () => {
  // const user = useSelector(
  //     (state: IRootState) => state.user
  // )
  // const userState = useSelector(selectUserState, shallowEqual);
  const [loading, setLoading] = useState(false);
  const userUuid = useSelector((state: IRootState) => state.user.uuid);

  // const navigate = useNavigate();

  const formMapRef = useRef<
    React.MutableRefObject<ProFormInstance<any> | undefined>[]
  >([]);

  const [filePostPerformFetch] =
    formSupplierApi.endpoints.postFile.useMutation();

  const [fileDelPerformFetch] = formSupplierApi.endpoints.delFile.useMutation();

  const uploadFile = async (options: any) => {
    const { file, onSuccess, onError } = options;
    var formData = new FormData();
    formData.append("file", file);
    if (userUuid) formData.append("userUuid", userUuid);
    setLoading(true);
    try {
      const response = await filePostPerformFetch({
        formData: formData,
      }).unwrap();
      openNotification("success", "Готово", "Файл загружен");
      const data = {
        path: response.data.path,
        status: "done",
        name: file.name,
      };
      onSuccess(data, file);
    } catch {
      onError();
    } finally {
      setLoading(false);
    }
  };

  const deleteFile = async (file: UploadFile<File>) => {
    var formData = new FormData();
    if (file.originFileObj) formData.append("file", file.originFileObj);
    if (userUuid) formData.append("userUuid", userUuid);
    setLoading(true);
    try {
      await fileDelPerformFetch({
        formData: formData,
      }).unwrap();
      openNotification("success", "Готово", "Файл удален");
      return Promise.resolve(true);
    } catch {
      return Promise.reject(false);
    } finally {
      setLoading(false);
    }
  };

  const submitRegistration = useCallback(async (values: any) => {
    //   if (!reCapthca){
    //       openNotification('error', 'Ошибка', 'Подтвердите, что вы не робот!')
    //       setLoading(false)
    //       return
    //   }
    //   const data = {
    //     type: values.type,
    //     contract: values.contract,
    //     inn: values.inn,
    //     name: values.name,
    //     address: values.address,
    //     job: values.job,
    //     lastname: values.lastname,
    //     firstname: values.firstname,
    //     surname: values.surname,
    //     phone: values.phone,
    //     email: values.email,
    //     password: values.password,
    //     waresGroup: values.waresGroup,
    //     services: values.services,
    //   } as IRegisterPartnerRequest;
    //   setLoading(true);
    //   try {
    //     await registerPartnerFetch(data).unwrap();
    //     openNotification(
    //       "success",
    //       "Выполнено",
    //       "Запрос на регистрацию отправлен, о результатах сообщим на email! Вы можете авторизоваться и заполнить анкету поставщика"
    //     );
    //     navigate("/login", { replace: true })
    //     return Promise.resolve(true);
    //   } finally {
    //     setLoading(false);
    //   }
  }, []);

  return (
    <FormSupplierComponent
      formMapRef={formMapRef}
      // user={userState}
      // searchInfoByInn={infoByInnPerformFetch}
      loading={loading}
      setLoading={setLoading}
      // infoByInn={infoByInn}
      submitRegistration={submitRegistration}
      uploadFile={uploadFile}
      deleteFile={deleteFile}
    />
  );
};
