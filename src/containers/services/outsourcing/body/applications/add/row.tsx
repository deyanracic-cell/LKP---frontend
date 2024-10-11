import { useCallback, useEffect, useMemo, useState } from "react";
import { Form } from "antd";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { outsourcingApi } from "api/outsourcing/api";
import { IOutsourcingAddDayEmployeeTableRow, IOutsourcingApplicationAddRowRequest, IOutsourcingEmployeesTableRow } from "api/outsourcing/types";
import { openNotification } from "modules/common";
import { DateFormat, IOutsourcingApplicationRowAddContainerProps } from "types";
import { OutsourcingApplicationRowAddComponent } from "components/services/outsourcing/body/applications/add/row";
import dayjs from "dayjs";

export const OutsourcingApplicationRowAddContainer: React.FC<
  IOutsourcingApplicationRowAddContainerProps
> = (props) => {
  const stateOutsourcing = useSelector(
    (state: IRootState) => state.outsourcing
  );
  const stateCommon = useSelector((state: IRootState) => state.common);
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const [filteredListEmployees, setFilteredListEmployees] = useState<IOutsourcingEmployeesTableRow[]>([])

  const {
    data: dataEmployees,
    refetch: refreshTableEmployees,
    isFetching: loadingEmployees,
  } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
    {
      supplierCode: currentSupplier.id,
      stores: props.addRowRecord.shopId,
    },
    { skip: !props.visible && !props.addRowRecord }
  );

  const [tableEmployees, setTableEmployees] = useState(
      [] as IOutsourcingAddDayEmployeeTableRow[]
  )

  const filteredEmployees = useMemo(() => {
      return (
          dataEmployees?.data?.tableContent.filter(
              (employee) => employee.statusName === 'VERIFICATION_PASSED'
          ) || []
      )
  }, [dataEmployees])

  useEffect(() => {
      setFilteredListEmployees(filteredEmployees)
  }, [filteredEmployees])

  useEffect(() => {
      if (props.visible) {
          refreshTableEmployees()
      }
  }, [props.visible, refreshTableEmployees])

  const [applicationRowAddPerformFetch, { isLoading: loading }] =
    outsourcingApi.endpoints.addOtsourcingApplicationRow.useMutation();

  const [form] = Form.useForm();

  const close = useCallback(() => {
    form.resetFields();
    props.setVisible(false);
    // dispatch(outsourcingActions.setViewAddEmployee(false));
  }, [form, props]);

  const changeTableEmployee = 
      (
          index: number,
          employeeGuid: string | undefined,
          startTime: string,
          endTime: string,
          guidStringTask: string
      ) => {
          const newData = [...tableEmployees]
          console.log(newData);
          newData[index] = {
              key: index,
              employeeGuid,
              timeStart: startTime,
              timeEnd: endTime,
              guidStringTask,
          }
          setTableEmployees(newData)
      }

  const applyParameters = useCallback(async () => {
    form.validateFields().then(async (formValues) => {
      // var outsourcingApplicationSlice = props.addRowRecord.outsourcingApplication?.map(
      //     (outsourcingApplication) => ({
      //       date: outsourcingApplication.date,
      //       guidStringTask: outsourcingApplication.guidStringTask,
      //     }));
      console.log(tableEmployees)
      const requestData: IOutsourcingApplicationAddRowRequest = {
          supplierCode: currentSupplier.id,
          dateFrom: dayjs(
              stateOutsourcing.period.startDate,
              DateFormat.toStringDDDot
          ).format(),
          dateTo: dayjs(
              stateOutsourcing.period.endDate,
              DateFormat.toStringDDDot
          ).format(),
          stores:
              stateCommon.checkStores.length !==
              stateCommon.availableStores.length
                  ? stateCommon.checkStores.map((param) => param.id).join(',')
                  : 'None',
          store: props.addRowRecord.shopId,
          direction: props.addRowRecord.directionId,
          typeWork: props.addRowRecord.typeWorkId,
          guidStringTask: props.addRowRecord.guidStringTask,
          data: tableEmployees
              .filter(
                  (employee) =>
                      employee.employeeGuid !== undefined &&
                      employee.guidStringTask !== undefined &&
                      employee.timeEnd !== undefined &&
                      employee.timeStart !== undefined
              )
              .map((entry) => ({
                  employee: entry.employeeGuid || '',
                  dateFrom: dayjs(entry.timeStart, 'DD.MM.YYYY').format(
                      'YYYY-MM-DDTHH:mm:ssZ'
                  ),
                  dateTo: dayjs(entry.timeEnd, 'DD.MM.YYYY').format(
                      'YYYY-MM-DDTHH:mm:ssZ'
                  ),
                  guidStringTask: entry.guidStringTask,
              })),
          // data: formValues.employees.map(
          //   (f: { employee: string; date: [Dayjs, Dayjs] }) => {
          //     const item = outsourcingApplicationSlice.find(item => item.date === f.date[0].format('YYYY-MM-DD'))
          //     if (item) {
          //       const guidStringTask = item.guidStringTask;
          //       outsourcingApplicationSlice.splice(outsourcingApplicationSlice.indexOf(item), 1)
          //       return {
          //         employee: f.employee,
          //         dateFrom: f.date[0].format(),
          //         dateTo: f.date[1].format(),
          //         guidStringTask: guidStringTask,
          //       }
          //     }
          //   }
          // ).filter((item: { employee: string; dateFrom: string; dateTo: string; guidStringTask: string} | undefined) => item != undefined)
      }
      try {
        await applicationRowAddPerformFetch(requestData).unwrap();
        openNotification("success", "Готово", "Заявка добавлена");
        close();
      } catch {}
    });
  }, [
    tableEmployees,
    applicationRowAddPerformFetch,
    close,
    currentSupplier.id,
    form,
    props.addRowRecord.directionId,
    props.addRowRecord.guidStringTask,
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
          changeTableEmployee={changeTableEmployee}
            // listEmployees={dataEmployees ? dataEmployees.data.tableContent : []}
          listEmployees={dataEmployees ? filteredListEmployees : []}
          addRowRecord={props.addRowRecord}
          stateOutsourcing={stateOutsourcing}
      />
  )
};
