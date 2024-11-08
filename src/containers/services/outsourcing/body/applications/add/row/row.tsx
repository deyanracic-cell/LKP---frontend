import { useCallback, useEffect, useMemo, useState } from "react";
import { Form } from "antd";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { outsourcingApi } from "api/outsourcing/api";
import { IOutsourcingAddDayEmployeeTableRow, IOutsourcingApplicationAddRowEmployeesRequest, IOutsourcingApplicationAddRowRequest, IOutsourcingEmployeesTableRow } from "api/outsourcing/types";
import { openNotification } from "modules/common";
import { DateFormat, IOutsourcingApplicationRowAddContainerProps } from "types";
import dayjs from "dayjs";
import { OutsourcingApplicationRowAdd } from "./row/rowAdd";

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
  const [tableEmployees, setTableEmployees] = useState<
      { index: number; employeeGuid: string; employee: string }[]
  >([])
  const [employeesDataRowRequiest, setEmployeesDataRowRequiest] =
      useState<IOutsourcingApplicationAddRowEmployeesRequest[]>([])
  // console.log('employeesDataRowRequiest', employeesDataRowRequiest)
  const [isDisabledBtnSendEmployees, setIsDisabledBtnSendEmployees] = useState(true);

  const filteredEmployees = useMemo(() => {
      return (
          dataEmployees?.data?.tableContent.filter(
              (employee) => employee.statusName === 'VERIFICATION_PASSED'
          ) || []
      )
  }, [dataEmployees, props.addRowRecord])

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

  useEffect(() => {
      form.setFieldsValue({
          period: [
              dayjs(
                  stateOutsourcing.period.startDate,
                  DateFormat.toStringDD
              ),
              dayjs(stateOutsourcing.period.endDate, DateFormat.toStringDD),
          ],
      })
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateOutsourcing.period])

  const close = useCallback(() => {
    // form.resetFields();
    form.resetFields(['employees'])
    props.setVisible(false);
    // dispatch(outsourcingActions.setViewAddEmployee(false));
  }, [form, props]);

  const applyParameters = useCallback(async () => {
    form.validateFields().then(async (formValues) => {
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
          employees: employeesDataRowRequiest,
          //   data: tableEmployees
          //       .filter(
          //           (employee) =>
          //               employee.employeeGuid !== undefined &&
          //               employee.guidStringTask !== undefined &&
          //               employee.timeEnd !== undefined &&
          //               employee.timeStart !== undefined
          //       )
          //       .map((entry) => ({
          //           employee: entry.employeeGuid || '',
          //           dateFrom: dayjs(entry.timeStart, 'DD.MM.YYYY').format(
          //               'YYYY-MM-DDTHH:mm:ssZ'
          //           ),
          //           dateTo: dayjs(entry.timeEnd, 'DD.MM.YYYY').format(
          //               'YYYY-MM-DDTHH:mm:ssZ'
          //           ),
          //           guidStringTask: entry.guidStringTask,
          //       })),
      }
      try {
        await applicationRowAddPerformFetch(requestData).unwrap();
        openNotification("success", "Готово", "Заявка добавлена");
        props.refreshTableApplications();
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
      <OutsourcingApplicationRowAdd
          startDate={stateOutsourcing.period.startDate}
          endDate={stateOutsourcing.period.endDate}
          visible={props.visible}
          loading={loadingEmployees || loading}
          applyParameters={applyParameters}
          close={close}
          form={form}
          // changeTableEmployee={changeTableEmployee}
          listEmployees={dataEmployees ? filteredListEmployees : []}
          addRowRecord={props.addRowRecord}
          // stateOutsourcing={stateOutsourcing}
          isDisabledBtnSendEmployees={isDisabledBtnSendEmployees}
          // tableContent={tableEmployees}
          setEmployeesDataRowRequiest={setEmployeesDataRowRequiest}
      />
  )
};
