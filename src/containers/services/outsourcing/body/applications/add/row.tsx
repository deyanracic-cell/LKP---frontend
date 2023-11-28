import { useCallback } from "react";
import { Form } from "antd";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import { outsourcingApi } from "api/outsourcing/api";
import {
  IOutsourcingApplicationAddRowRequest,
  IOutsourcingEmployeeAddRequest,
} from "api/outsourcing/types";
import { outsourcingActions } from "redux/actions";
import { OutsourcingEmployeeAddComponent } from "components/services/outsourcing/body/employees/add";
import { openNotification } from "modules/common";
import { IOutsourcingApplicationRowAddContainerProps } from "types";
import { OutsourcingApplicationRowAddComponent } from "components/services/outsourcing/body/applications/add/row";
import { Dayjs } from "dayjs";

export const OutsourcingApplicationRowAddContainer: React.FC<
  IOutsourcingApplicationRowAddContainerProps
> = (props) => {
  const dispatch = useAppDispatch();
  const stateOutsourcing = useSelector(
    (state: IRootState) => state.outsourcing
  );
  const stateCommon = useSelector((state: IRootState) => state.common);
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );

  const {
    data: dataEmployees,
    // refetch: refreshTableEmployees,
    isFetching: loadingEmployees,
  } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
    {
      supplierCode: currentSupplier.id,
      stores: props.addRowRecord.shopId,
    },
    { skip: !props.visible && !props.addRowRecord }
  );

  const [applicationRowAddPerformFetch, { isLoading: loading }] =
    outsourcingApi.endpoints.addOtsourcingApplicationRow.useMutation();

  const [form] = Form.useForm();

  const close = useCallback(() => {
    form.resetFields();
    props.setVisible(false);
    // dispatch(outsourcingActions.setViewAddEmployee(false));
  }, [form, props]);

  const applyParameters = useCallback(async () => {
    form.validateFields().then(async (formValues) => {
      const requestData: IOutsourcingApplicationAddRowRequest = {
        supplierCode: currentSupplier.id,
        dateFrom: stateOutsourcing.period.startDate,
        dateTo: stateOutsourcing.period.endDate,
        stores:
          stateCommon.checkStores.length !== stateCommon.availableStores.length
            ? stateCommon.checkStores.map((param) => param.id).join(",")
            : "None",
        store: props.addRowRecord.shopId,
        direction: props.addRowRecord.directionId,
        typeWork: props.addRowRecord.typeWorkId,
        guidStringTask: props.addRowRecord.guidStringTask,
        data: formValues.employees.map(
          (f: { employee: string; date: [Dayjs, Dayjs] }) => ({
            employee: f.employee,
            dateFrom: f.date[0].format("YYYY-MM-DD"),
            dateTo: f.date[1].format("YYYY-MM-DD"),
            // guidStringTask: f.
          })
        ),
      };

      await applicationRowAddPerformFetch(requestData).unwrap();
      openNotification("success", "Готово", "Заявка добавлена");
      close();
    });
  }, [
    applicationRowAddPerformFetch,
    close,
    currentSupplier.id,
    form,
    props.addRowRecord.directionId,
    props.addRowRecord.shopId,
    props.addRowRecord.typeWorkId,
    stateCommon.availableStores.length,
    stateCommon.checkStores,
    stateOutsourcing.period.endDate,
    stateOutsourcing.period.startDate,
  ]);

  return (
    <OutsourcingApplicationRowAddComponent
      visible={props.visible}
      loading={loadingEmployees || loading}
      applyParameters={applyParameters}
      close={close}
      form={form}
      listEmployees={dataEmployees ? dataEmployees.tableContent : []}
      addRowRecord={props.addRowRecord}
    />
  );
};
