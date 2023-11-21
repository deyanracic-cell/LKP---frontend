import React, {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { FormSupplierComponent } from "components/services/formSupplier";
import { ProFormInstance } from "@ant-design/pro-components";
import { commonApi } from "api/common/api";
import { fileToBase64 } from "containers/main/excel";
import { openNotification } from "modules/common";
import { formSupplierApi } from "api/formSupplier/api";
import { DateFormat, UploadCustomRequestType } from "types";
import { UploadFile } from "antd/lib";
import { ISaveFormPostRequest, SaveFormPost } from "api/formSupplier/types";
import dayjs from "dayjs";

export const FromSupplierContainer: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const userState = useSelector((state: IRootState) => state.user);

  const formMapRef = useRef<
    React.MutableRefObject<ProFormInstance<any> | undefined>[]
  >([]);

  const [filePostPerformFetch] =
    formSupplierApi.endpoints.postFile.useMutation();

  const [fileDelPerformFetch] = formSupplierApi.endpoints.delFile.useMutation();
  const [formSavePerformFetch] =
    formSupplierApi.endpoints.saveForm.useMutation();

  const { data: contactListResponse } =
    formSupplierApi.endpoints.getContacts.useQuery();

  const { data: formActiveResponse, isFetching: loadingFormActive } =
    formSupplierApi.endpoints.getFormSupplierActive.useQuery(
      {
        userLogin: userState.login,
        currentSupplier: userState.currentSupplier.id,
      },
      {
        skip: !userState.login,
      }
    );

  useEffect(() => {
    if (formActiveResponse?.data) {
      console.log("");
      const t = dayjs(formActiveResponse.data.companyCreatedDate, DateFormat.toStringDDDot)
      formMapRef.current[0].current?.setFieldsValue(
        Object.assign({},formActiveResponse.data, {
          companyCreatedDate: dayjs(formActiveResponse.data.companyCreatedDate, DateFormat.toStringDDDot),
          dateBeginDover: dayjs(formActiveResponse.data.dateBeginDover, DateFormat.toStringDDDot),
          alcoDateRange: formActiveResponse.data.alcoDateRange.map((d) =>
            dayjs(d, DateFormat.toStringDDDot)
          ),
        })
      );
    }
  }, [formActiveResponse]);

  useEffect(() => {
    if (contactListResponse?.data) {
      formMapRef.current[0].current?.setFieldsValue({
        employees: contactListResponse.data.map((u) => ({
          post: u.value,
          code: u.id,
        })),
      });
    }
  }, [contactListResponse]);

  const uploadFile = async (options: any, codeFile: string) => {
    const { file, onSuccess, onError } = options;
    var formData = new FormData();
    formData.append("file", file);
    formData.append("codeFile", codeFile);
    formData.append("formId", "Идентификатор анкеты");
    formData.append("supplierId", userState.currentSupplier.id);
    if (userState.login) formData.append("userId", userState.login);
    setLoading(true);
    try {
      const response = await filePostPerformFetch({
        formData: formData,
      }).unwrap();
      openNotification("success", "Готово", "Файл загружен");
      const data = {
        path: response.data.pathAbs,
        status: "done",
        name: file.name,
        modelId: response.data.id,
      };
      onSuccess(data, file);
    } catch {
      onError();
    } finally {
      setLoading(false);
    }
  };

  const deleteFile = async (file: UploadFile<File>) => {
    setLoading(true);
    try {
      //@ts-ignore
      var id = file.response.modelId;
      await fileDelPerformFetch(id).unwrap();
      openNotification("success", "Готово", "Файл удален");
      return Promise.resolve(true);
    } catch {
      return Promise.reject(false);
    } finally {
      setLoading(false);
    }
  };

  const submitRegistration = useCallback(
    async (values: any) => {
      const data: ISaveFormPostRequest = Object.assign(
        {},
        new SaveFormPost(),
        {
          currentSupplier: userState.currentSupplier.id,
          userLogin: userState.login,
          status: "1",
        },
        values as ISaveFormPostRequest
      );
      setLoading(true);
      try {
        await formSavePerformFetch(data).unwrap();
        openNotification("success", "Выполнено", "Анкета сохранена");
        // return Promise.resolve(true);
      } finally {
        setLoading(false);
      }
    },
    [formSavePerformFetch, userState.currentSupplier.id, userState.login]
  );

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
