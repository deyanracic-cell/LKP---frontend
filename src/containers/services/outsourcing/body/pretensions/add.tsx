import { useCallback, useEffect, useState } from "react";
import { Form } from "antd";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import { outsourcingApi } from "api/outsourcing/api";
import { outsourcingActions } from "redux/actions";
import { openNotification } from "modules/common";
import { OutsourcingPretensionAddComponent } from "components/services/outsourcing/body/pretensions/add";
import {
  IOutsourcingPretensionAddEmployeeBody,
  IOutsourcingPretensionAddRequest,
  IOutsourcingPretensionEmployeeTableRow,
  IOutsourcingSelectionEmployeesRequest,
  IOutsourcingSelectionEmployeesResponse,
} from "api/outsourcing/types";
import _ from "lodash";

export const OutsourcingPretensionsAddContainer: React.FC = () => {
  const dispatch = useAppDispatch();

  const [form] = Form.useForm();
  const [activeKey, setActiveKey] = useState("main");
  const stateOutsourcing = useSelector(
    (state: IRootState) => state.outsourcing
  );
  const stateCommon = useSelector((state: IRootState) => state.common);
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const [dataEmployees, setDataEmployees] = useState(
    undefined as IOutsourcingSelectionEmployeesResponse | undefined
  );
  const [viewSelectionEmployee, setViewSelectionEmployee] = useState(false);
  const [paramsSelectionEmployee, setParamsSelectionEmployee] = useState(
    {} as IOutsourcingSelectionEmployeesRequest
  );

  const [pretensionAddPerformFetch, { isLoading: loading }] =
    outsourcingApi.endpoints.addOtsourcingPretension.useMutation();

  const { data: selectionEmployeeData, isFetching: loadingSelectionEmployee } =
    outsourcingApi.endpoints.getSelectionEmployees.useQuery(
      paramsSelectionEmployee,
      { skip: !viewSelectionEmployee }
    );

  useEffect(() => {
    setDataEmployees(selectionEmployeeData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectionEmployeeData]);


  const close = useCallback(() => {
    form.resetFields();
    setViewSelectionEmployee(false)
    setDataEmployees(undefined)
    setActiveKey("main");
    dispatch(outsourcingActions.setViewAddPretension(false));
  }, [dispatch, form]);

  const selectionEmployeeClick = useCallback(async () => {
    const formValues = form.getFieldsValue();
    if (!formValues.period || !formValues.store) {
      setDataEmployees(undefined);
      return false;
    }

    // if (!formValues.period) {
    //   openNotification("error", "Ошибка", "Необходимо указать период");
    //   return false;
    // }
    // if (!formValues.store) {
    //   openNotification("error", "Ошибка", "Необходимо указать магазин");
    //   return false;
    // }
    setParamsSelectionEmployee({
      supplierCode: currentSupplier.id,
      dateFrom: formValues.period[0].format("DD.MM.YYYY"),
      dateTo: formValues.period[1].format("DD.MM.YYYY"),
      store: formValues.store,
    });
    setViewSelectionEmployee(true);
  }, [form, currentSupplier.id]);

  const applyParameters = useCallback(async (status: string, funcAfter?: () => void) => {
    form.validateFields().then(async (formValues) => {
      let employees: IOutsourcingPretensionAddEmployeeBody[] = [];
      dataEmployees?.tableContent.forEach((r) => {
        if (r.countPretension && r.countPretension !== r.countFact) {
          employees.push({
            employee: r.employeeGuid,
            direction: r.directionGuid,
            typeWork: r.typeWorkGuid,
            hours: r.countPretension,
            date: r.date,
          });
        }
      });
      if (!employees.length) {
        openNotification(
          "error",
          "Ошибка",
          "Необходимо отредактировать часы сотрудников, по которым составляется претензия"
        );
        return false;
      }
      const requestData: IOutsourcingPretensionAddRequest = {
        supplierCode: currentSupplier.id,
        dateFrom: stateOutsourcing.period.startDate.moment.format("DD.MM.YYYY"),
        dateTo: stateOutsourcing.period.endDate.moment.format("DD.MM.YYYY"),
        stores:
          stateCommon.checkStores.length !== stateCommon.availableStores.length
            ? stateCommon.checkStores.map((param) => param.id).join(",")
            : "None",
        data: {
          store: formValues.store,
          comment: formValues.comment,
          employees: employees,
        },
      };

      const response = await pretensionAddPerformFetch(requestData).unwrap();
      openNotification("success", "Готово", "Претензия сохранена");
      
      if (funcAfter) {
        // if (applicationId === priceChangeState.editApplicationId) {
        //   setEffectReloadApplication(!effectReloadApplication);
        // } else {
        //   dispatch(priceChangeActions.setEditApplicationID(applicationId));
        // }
        funcAfter();
      }
      else{
      close();

      }
    });
  }, [
    form,
    dataEmployees?.tableContent,
    currentSupplier.id,
    stateOutsourcing.period.startDate.moment,
    stateOutsourcing.period.endDate.moment,
    stateCommon.checkStores,
    stateCommon.availableStores.length,
    pretensionAddPerformFetch,
    close,
  ]);

  const onInputChangeHours = useCallback(
    (
      record: IOutsourcingPretensionEmployeeTableRow,
      index: number,
      value: number | null
    ) => {
      let cloneObject = _.cloneDeep(dataEmployees);
      let pretension: number = record.countFact;
      if (value && record.countFact !== value) {
        pretension = value;
      }
      cloneObject &&
        (cloneObject.tableContent[index].countPretension = pretension);
      setDataEmployees(cloneObject);
    },
    [dataEmployees]
  );
  return (
    <OutsourcingPretensionAddComponent
      visible={stateOutsourcing.viewAddPretension}
      loading={loading || loadingSelectionEmployee || stateOutsourcing.loadingPretension}
      applyParameters={applyParameters}
      close={close}
      form={form}
      listStores={stateCommon.availableStores}
      dataEmployees={dataEmployees}
      selectionEmployeeClick={selectionEmployeeClick}
      onInputChangeHours={onInputChangeHours}
      activeKey={activeKey}
      setActiveKey={setActiveKey}
      editPretensionId={stateOutsourcing.editPretensionId}
     
    />
  );
};
