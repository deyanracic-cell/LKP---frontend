import { useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import { outsourcingApi } from "api/outsourcing/api";
import { IOutsourcingEmployeesTableRow } from "api/outsourcing/types";
import { outsourcingActions } from "redux/actions";
import { OutsourcingEmployeesComponent } from "components/services/outsourcing/body/employees";
import { openNotification } from "modules/common";

export const OutsourcingEmployeesContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const stateOutsourcing = useSelector(
    (state: IRootState) => state.outsourcing
  );
  const stateCommon = useSelector((state: IRootState) => state.common);
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );

  const [employeeDeletePerformFetch] =
    outsourcingApi.endpoints.deleteOtsourcingEmployee.useMutation();

  const {
    data: dataApi,
    refetch: refreshTableEmployees,
    isFetching: loadingEmployees,
  } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery({
    supplierCode: currentSupplier.id,
    stores:
      stateCommon.checkStores.length !== stateCommon.availableStores.length
        ? stateCommon.checkStores.map((param) => param.id).join(",")
        : "None",
  });

  useEffect(() => {
    if (stateOutsourcing.reloadEmployees) {
      refreshTableEmployees();
      dispatch(outsourcingActions.setReloadEmployees(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateOutsourcing.reloadEmployees]);

  const deleteEmployee = useCallback(
    async (record: IOutsourcingEmployeesTableRow) => {
      try {
        dispatch(outsourcingActions.loading(true));

        await employeeDeletePerformFetch({
          supplierCode: currentSupplier.id,
          stores:
            stateCommon.checkStores.length !==
            stateCommon.availableStores.length
              ? stateCommon.checkStores.map((param) => param.id).join(",")
              : "None",
          employeeGuid: record.employeeGuid,
        }).unwrap();
        openNotification(
          "success",
          "Готово",
          `Сотрудник ${record.employee} деактивирован`
        );
      } finally {
        dispatch(outsourcingActions.loading(false));
      }
    },
    [
      currentSupplier.id,
      dispatch,
      employeeDeletePerformFetch,
      stateCommon.availableStores.length,
      stateCommon.checkStores,
    ]
  );


  const editEmployee = useCallback(
    async (record: IOutsourcingEmployeesTableRow) => {
      // console.log('editEmployee', record)
      try {
        dispatch(outsourcingActions.setCurrentEmployeeUpdate(record)) // сохраняем в state для отрисовке данных в форме редактирования (с бека приходит пустое поле fileData)
        dispatch(outsourcingActions.loading(true));
        dispatch(outsourcingActions.setViewEditEmployee(true))
        
      } finally {
        dispatch(outsourcingActions.loading(false));
      }
    },
    [
      currentSupplier.id,
      dispatch,
      employeeDeletePerformFetch,
    ]
  );

  // console.log(dataApi?.data.tableContent)

  return (
    <OutsourcingEmployeesComponent
      tableContent={dataApi ? dataApi.data.tableContent : []}
      loading={loadingEmployees}
      filterListCity={dataApi ? dataApi.data.city : []}
      deleteEmployee={deleteEmployee}
      editEmployee={editEmployee}
    />
  );
};
