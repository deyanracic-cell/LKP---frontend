import { useCallback, useEffect } from "react";
import { Form } from "antd";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import { outsourcingApi } from "api/outsourcing/api";
import { IOutsourcingEmployeeUpdateRequest, IOutsourcingEmployeesTableRow } from "api/outsourcing/types";
import { outsourcingActions } from "redux/actions";
import { OutsourcingEmployeeAddComponent } from "components/services/outsourcing/body/employees/add";
import { openNotification } from "modules/common";
import dayjs from "dayjs";
import { OutsourcingEmployeeEditComponent } from "components/services/outsourcing/body/applications/edit/OutsourcingEmployeeEditComponent";

export const OutsourcingEmployeeEditContainer: React.FC<{ visible: boolean; onClose: () => void; employeeData:any }> = ({ visible, onClose, employeeData }) => {
    console.log(employeeData)
  const dispatch = useAppDispatch();
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
      const currentSupplier = useSelector(
          (state: IRootState) => state.user.currentSupplier
      )
  const stateCommon = useSelector((state: IRootState) => state.common);
  
  const [employeeUpdatePerformFetch, { isLoading: loading }] = outsourcingApi.endpoints.updateOtsourcingEmployee.useMutation();

  const [form] = Form.useForm();

  // заполняем форму данными сотрудника
  const populateForm = useCallback(() => {
    if (employeeData) {
      form.setFieldsValue({
          inn: employeeData.inn,
          surname: employeeData.surname,
          firstname: employeeData.firstname,
          patronymic: employeeData.patronymic,
          passportSeries: employeeData.passportSeries,
          passportNumber: employeeData.passportNumber,
          address: employeeData.address,
          phone: employeeData.phone,
          birthdate: employeeData.birthdate,
          city: employeeData.city,
          //date: employeeData.date,
          //date: employeeData.date,
      })
    }
  }, [employeeData, form]);

    useEffect(() => {
        if (visible) {
            populateForm()
        }
    }, [visible, populateForm])


  const close = useCallback(() => {
      form.resetFields()
      dispatch(outsourcingActions.setViewEditEmployee(false))
      dispatch(outsourcingActions.setEmployeePhoto(''))
      onClose()
  }, [dispatch, form])

const applyParameters = useCallback(async () => {
    form.validateFields().then(async (formValues) => {
        if (!stateOutsourcing.employeePhoto) {
            openNotification(
                'warning',
                'Редактирование сотрудника',
                'Укажите, пожалуйста, фото, если необходимо'
            )
            return
        }

        const requestData: IOutsourcingEmployeeUpdateRequest = {
            employeeGuid: employeeData.employeeGuid, // уникальный идентификатор сотрудника
            supplierCode: currentSupplier.id,
            stores:
                stateCommon.checkStores.length !==
                stateCommon.availableStores.length
                    ? stateCommon.checkStores.map((param) => param.id).join(',')
                    : 'None',
            inn: formValues.inn,
            name: `${formValues.surname} ${formValues.firstname} ${formValues.patronymic}`,
            firstname: formValues.firstname,
            surname: formValues.surname,
            patronymic: formValues.patronymic,
            passportSeries: formValues.passportSeries,
            passportNumber: formValues.passportNumber,
            address: formValues.address,
            phone: formValues.phone.replace(/[^\d]/g, ''),
            fileData: stateOutsourcing.employeePhoto,
            birthdate: formValues.birthdate,
            cityGuid: formValues.city,
            //date: dayjs(employeeData.date),
        }
        try {
            await employeeUpdatePerformFetch(requestData).unwrap() // выполнение обновления
            openNotification(
                'success',
                'Готово',
                'Информация о сотруднике обновлена'
            )
            close() // закрытие модального окна или формы
        } catch (error) {
            console.error(error)
        }
    })
}, [
    close,
    currentSupplier.id,
    employeeUpdatePerformFetch,
    form,
    stateCommon.availableStores.length,
    stateCommon.checkStores,
    stateOutsourcing,
    employeeData.employeeGuid,
])

  return (
      <OutsourcingEmployeeEditComponent
          visible={visible}
          loading={loading}
          applyParameters={applyParameters}
          close={close}
          form={form}
          listCities={stateCommon.availableCities}
      />
  )
};