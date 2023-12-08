import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { FormSupplierComponent } from "components/services/formSupplier";
import { ProFormInstance } from "@ant-design/pro-components";
import { openNotification } from "modules/common";
import { formSupplierApi } from "api/formSupplier/api";
import { DateFormat } from "types";
import { UploadFile } from "antd/lib";
import {
  IFilePostData,
  ISaveFormPostFirstStep,
  ISaveFormPostRequest,
  SaveFormPost,
} from "api/formSupplier/types";
import dayjs from "dayjs";
import { Modal, Space } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { UploadFileStatus } from "antd/lib/upload/interface";

export const FromSupplierContainer: React.FC = () => {
  const [modal, contextHolder] = Modal.useModal();
  const userState = useSelector((state: IRootState) => state.user);
  const [loading, setLoading] = useState(false);
  const [disabledForm, setDisabledForm] = useState(false);
  const [formId, setFormId] = useState("");
  const [fileUploadList, setFileUploadList] = useState([] as IFilePostData[]);

  const formMapRef = useRef<
    React.MutableRefObject<ProFormInstance<any> | undefined>[]
  >([]);

  const [filePostPerformFetch] =
    formSupplierApi.endpoints.postFile.useMutation();

  const [fileDelPerformFetch] = formSupplierApi.endpoints.delFile.useMutation();
  const [formSaveFirstStepPerformFetch] =
    formSupplierApi.endpoints.saveFormFirstStep.useMutation();
  const [formSavePerformFetch] =
    formSupplierApi.endpoints.saveForm.useMutation();

  const { data: contactListResponse } =
    formSupplierApi.endpoints.getContacts.useQuery();

  const { data: formActiveResponse, isFetching: loadingFormActive } =
    formSupplierApi.endpoints.getFormSupplierActive.useQuery(
      {
        userLogin: userState.login,
        // currentSupplier: userState.currentSupplier.id,
      },
      {
        skip: !userState.login,
      }
    );

  const setFormValues = useCallback((formData: ISaveFormPostRequest) => {
    setFormId(formData.formId);
    const firstStepValues = formData.firstStep;
    formMapRef.current[0].current?.setFieldsValue(
      Object.assign({}, firstStepValues, {
        companyCreatedDate: firstStepValues.companyCreatedDate
          ? dayjs(firstStepValues.companyCreatedDate, DateFormat.toStringDDDot)
          : undefined,
        dateBeginDover: firstStepValues.dateBeginDover
          ? dayjs(firstStepValues.dateBeginDover, DateFormat.toStringDDDot)
          : undefined,
        alcoDateRange: firstStepValues.alcoDateRange?.map((d) =>
          dayjs(d, DateFormat.toStringDDDot)
        ),
        contactOfProviderTable: firstStepValues.contactOfProviderTable.map(
          (c) => {
            var data = Object.assign({}, c, {
              timeRange: c.timeRange?.map((t) => dayjs(t, "HH:mm")),
            });
            return data;
          }
        ),
      })
    );

    formMapRef.current[1].current?.setFieldsValue({
      files: formData.secondStep.fileList?.reduce(
        (obj, cur) => ({ ...obj, [cur.codeFile]: returnFileObj(cur) }),
        {}
      ),
    });

    setFileUploadList(
      formData.secondStep.fileList ? formData.secondStep.fileList : []
    );
  }, []);

  useEffect(() => {
    setFormId("");
    setFileUploadList([]);
    setDisabledForm(false)
    if (formActiveResponse?.data) {
      const corportalData = formActiveResponse?.data.corportalData;
      const formData = formActiveResponse?.data.formData;
      if (corportalData) {
        modal.info({
          title: corportalData.status,
          content: corportalData.errorDetails ? <Space direction="vertical">{corportalData.errorDetails}</Space> : "",
          centered: true,
        });
        setDisabledForm(!corportalData.editable)
        if (formData) {
          setFormValues(formData);
        }
      } else if (formData) {
        modal.confirm({
          title: "Продолжить редактирование ранее созданной анкеты?",
          centered: true,
          icon: <ExclamationCircleOutlined rev={undefined} />,
          okText: "Подтвердить",
          cancelText: "Начать заново",
          onOk() {
            setFormValues(formData);
          },
        });
      }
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

  const returnFileObj = (data: IFilePostData) => {
    return {
      uid: data.id,
      response: { modelId: data.id },
      name: data.fileUserName,
      status: "done" as UploadFileStatus,
      url: data.pathAbs,
    };
  };

  const returnFileList = (codeFile: string) => {
    const userFile = fileUploadList.find((uf) => uf.codeFile === codeFile);
    const file = userFile ? [returnFileObj(userFile)] : [];
    return file;
  };

  const uploadFile = async (options: any, codeFile: string) => {
    const { file, onSuccess, onError } = options;
    var formData = new FormData();
    formData.append("file", file);
    formData.append("codeFile", codeFile);
    formData.append("formId", formId);
    formData.append("supplierId", userState.currentSupplier.id);
    if (userState.login) formData.append("userId", userState.login);
    setLoading(true);
    try {
      const response = await filePostPerformFetch({
        formData: formData,
      }).unwrap();
      if (response.data.id) {
        openNotification("success", "Готово", "Файл загружен");
        const data = {
          path: response.data.pathAbs,
          status: "done",
          name: file.name,
          modelId: response.data.id,
        };
        const newFileList = [...fileUploadList];
        newFileList.push(response.data);
        setFileUploadList(newFileList);
        onSuccess(data, file);
      } else {
        onError();
      }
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
      await fileDelPerformFetch({ id: id, formId: formId }).unwrap();

      var newFileList = [...fileUploadList];
      newFileList = newFileList.filter((f) => f.id !== id);
      setFileUploadList(newFileList);
      openNotification("success", "Готово", "Файл удален");
      return Promise.resolve(true);
    } catch {
      return Promise.reject(false);
    } finally {
      setLoading(false);
    }
  };

  const getValuesForm = useCallback(
    (values: any, status: string) => {
      const data: ISaveFormPostRequest = Object.assign(
        {},
        new SaveFormPost(),
        {
          currentSupplier: userState.currentSupplier.id,
          userLogin: userState.login,
          status: status,
          formId: formId,
        },
        { firstStep: values as ISaveFormPostFirstStep },
        {
          secondStep: {
            fileList: fileUploadList,
          },
        }
      );
      return data;
    },
    [fileUploadList, formId, userState.currentSupplier.id, userState.login]
  );

  const submitFirstStepRegistration = useCallback(
    async (values: any) => {
      const data: ISaveFormPostRequest = getValuesForm(values, "1");
      setLoading(true);
      try {
        const response = await formSaveFirstStepPerformFetch(data).unwrap();
        if (response.data.formId) {
          setFormId(response.data.formId);
          openNotification("success", "Выполнено", "Анкета сохранена");
          return true;
        }
        return false;
      } catch (error) {
        return false;
      } finally {
        setLoading(false);
      }
    },
    [formSaveFirstStepPerformFetch, getValuesForm]
  );

  const validateAndsubmitFirstStepRegistration = useCallback(async () => {
    try {
      formMapRef.current[0].current
        ?.validateFieldsReturnFormatValue?.()
        .then(async (values) => {
          await submitFirstStepRegistration(values);
        })
        .catch((error) => {
          formMapRef.current[0].current?.scrollToField(
            error.errorFields[0].name[0]
          );
          // openNotification("error", "Ошибка", error.message);
        });
    } finally {
    }
  }, [submitFirstStepRegistration]);

  const submitForm = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        const data: ISaveFormPostRequest = getValuesForm(values, "2");
        const response = await formSavePerformFetch(data).unwrap();
        if (response.data.formId) {
          setFormId("");
          openNotification("success", "Выполнено", "Анкета зарегистрирована");
          return Promise.resolve(true);
        }
        return Promise.reject(false);
      } catch {
        return Promise.reject(false);
      } finally {
        setLoading(false);
      }
    },
    [formSavePerformFetch, getValuesForm]
  );

  return (
    <>
      <FormSupplierComponent
        formMapRef={formMapRef}
        formId={formId}
        loading={loading || loadingFormActive}
        setLoading={setLoading}
        submitFirstStepRegistration={submitFirstStepRegistration}
        uploadFile={uploadFile}
        deleteFile={deleteFile}
        fileUploadList={fileUploadList}
        returnFileList={returnFileList}
        validateAndsubmitFirstStepRegistration={
          validateAndsubmitFirstStepRegistration
        }
        submitForm={submitForm}
        disabledForm={disabledForm}
      />
      {contextHolder}
    </>
  );
};
