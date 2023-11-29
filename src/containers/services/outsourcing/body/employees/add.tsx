import { useCallback } from "react";
import { Form } from "antd";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import { outsourcingApi } from "api/outsourcing/api";
import { IOutsourcingEmployeeAddRequest } from "api/outsourcing/types";
import { outsourcingActions } from "redux/actions";
import { OutsourcingEmployeeAddComponent } from "components/services/outsourcing/body/employees/add";
import { openNotification } from "modules/common";
import { DateFormat } from "types";

export const OutsourcingEmployeeAddContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const stateOutsourcing = useSelector(
    (state: IRootState) => state.outsourcing
  );
  const stateCommon = useSelector((state: IRootState) => state.common);
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );

  const [employeeAddPerformFetch, { isLoading: loading }] =
    outsourcingApi.endpoints.addOtsourcingEmployee.useMutation();

  const [form] = Form.useForm();

  const close = useCallback(() => {
    form.resetFields();
    dispatch(outsourcingActions.setViewAddEmployee(false));
  }, [dispatch, form]);

  const applyParameters = useCallback(async () => {
    form.validateFields().then(async (formValues) => {
      const requestData: IOutsourcingEmployeeAddRequest = {
        supplierCode: currentSupplier.id,
        stores:
          stateCommon.checkStores.length !== stateCommon.availableStores.length
            ? stateCommon.checkStores.map((param) => param.id).join(",")
            : "None",
        cityGuid: formValues.city,
        name: formValues.name,
        date: formValues.date.format(DateFormat.toStringYYY),
      };

      await employeeAddPerformFetch(requestData).unwrap();
      openNotification("success", "Готово", "Сотрудник добавлен");
      close();
    });

    // try {
    //   const formValues = form.getFieldsValue(["name", "city", "date"]);

    //   const requestData: IOutsourcingEmployeeAddRequest = {
    //     supplierCode: currentSupplier.id,
    //     stores:
    //       stateCommon.checkStores.length !== stateCommon.availableStores.length
    //         ? stateCommon.checkStores.map((param) => param.id).join(",")
    //         : "None",
    //     cityGuid: formValues.city,
    //     name: formValues.name,
    //     date: formValues.date.format("YYYY-MM-DD"),
    //   };

    //   await employeeAddPerformFetch(requestData).unwrap();
    //   openNotification("success", "Готово", "Сотрудник добавлен");
    //   close();
    // } finally {
    // }
  }, [
    close,
    currentSupplier.id,
    employeeAddPerformFetch,
    form,
    stateCommon.availableStores.length,
    stateCommon.checkStores,
  ]);

  return (
    <OutsourcingEmployeeAddComponent
      visible={stateOutsourcing.viewAddEmployee}
      loading={loading}
      applyParameters={applyParameters}
      close={close}
      form={form}
      listCities={stateCommon.availableCities}
    />
  );
};
