import {
  IPageHeaderOutsourcingContainerProps,
  UploadCustomRequestType,
} from "types";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import { PageHeaderOutsourcingForm } from "components/services/outsourcing/header";
import { outsourcingActions } from "redux/actions";
import { openNotification } from "modules/common";
import { outsourcingApi } from "api/outsourcing/api";
import { fileToBase64 } from "containers/main/excel";

export const PageHeaderOutsourcingContainer: React.FC<
  IPageHeaderOutsourcingContainerProps
> = (props) => {
  const dispatch = useAppDispatch();
  const instruction = useSelector(
    (state: IRootState) => state.common.instruction.outsourcing
  );
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const stateCommon = useSelector((state: IRootState) => state.common);
  // const period = useSelector((state: IRootState) => state.outsourcing.period);
  // const stateUser = useSelector((state: IRootState) => state.user);
  function handleClickAddEmployee() {
    dispatch(outsourcingActions.setViewAddEmployee(true));
  }

  const [postFileEmployeesPerformFetch] =
    outsourcingApi.endpoints.postFileEmployees.useMutation();

  const uploadFileEmployees = async (options: UploadCustomRequestType) => {
    const { file } = options;
    await fileToBase64(file)
      .then(async (fileBase64: string | unknown) => {
        if (typeof fileBase64 !== "string") return;
        const k = "base64,";
        const i = fileBase64.indexOf(k);
        // if (i === -1) return;
        // const b = file.name.lastIndexOf(".");

        dispatch(outsourcingActions.loading(true));
        try {
          const data = await postFileEmployeesPerformFetch({
            supplierCode: currentSupplier.id,
            // extension: file.name.slice(b + 1),
            data: fileBase64.slice(i + k.length),
            stores:
              stateCommon.checkStores.length !== stateCommon.availableStores.length
                ? stateCommon.checkStores.map((param) => param.id).join(",")
                : "None",
          }).unwrap();
          openNotification("success", "Готово", "Файл загружен. Добавлено "+data.tableContent.length + " сотрудников");
        } finally {
          dispatch(outsourcingActions.loading(false));
        }
      })
      .catch((e) => {
        dispatch(outsourcingActions.loading(false));
      });
  };

  return (
    <PageHeaderOutsourcingForm
      setParametersVisible={props.setParametersVisible}
      // setSettingsVisible={props.setSettingsVisible}
      refreshTbls={props.refreshTbls}
      stateCommon={stateCommon}
      // handleClickExcel={handleClickExcel}
      activeTab={props.activeTab}
      instruction={instruction}
      handleClickAddEmployee={handleClickAddEmployee}
      uploadFileEmployees={uploadFileEmployees}
      // handleClickAddConditions={props.handleClickAddConditions}
    />
  );
};

export default PageHeaderOutsourcingContainer;
