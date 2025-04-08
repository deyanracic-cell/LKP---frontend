import { useCallback, useState } from "react"
import { Form } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { outsourcingApi } from "api/outsourcing/api"
import { IOutsourcingEmployeeAddRequest } from "api/outsourcing/types"
import { outsourcingActions } from "redux/actions"
import { OutsourcingEmployeeAddComponent } from "components/services/outsourcing/body/employees/add"
import { openNotification } from "modules/common"

export const OutsourcingEmployeeAddContainer: React.FC = () => {
    const [form] = Form.useForm()
    const dispatch = useAppDispatch()
    const { viewAddEmployee } = useSelector((state: IRootState) => {
        return state.outsourcing
    })

    const stateCommon = useSelector((state: IRootState) => {
        return state.common
    })
    const currentSupplier = useSelector((state: IRootState) => {
        return state.user.currentSupplier
    })

    const [employeeAddPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.addOtsourcingEmployee.useMutation()

    const [employeePhoto, setEmployeePhoto] = useState<null | string>(null)

    const close = useCallback(() => {
        form.resetFields()
        dispatch(outsourcingActions.setViewAddEmployee(false))
        setEmployeePhoto(null)
    }, [dispatch, form, setEmployeePhoto])

    const applyParameters = useCallback(async () => {
        form.validateFields().then(async (formValues) => {
            if (!employeePhoto) {
                openNotification(
                    "warning",
                    "Добавление сотрудника",
                    "Загрузите, пожалуйста фото"
                )
                return
            }

            const requestData: IOutsourcingEmployeeAddRequest = {
                returnFiles: true,
                supplierCode: currentSupplier.id,
                stores:
                    stateCommon.checkStores.length !==
                    stateCommon.availableStores.length
                        ? stateCommon.checkStores
                              .map((param) => {
                                  return param.id
                              })
                              .join(",")
                        : "None",
                inn: formValues.inn,
                name: `${formValues.surname} ${formValues.firstname} ${formValues.patronymic}`,
                firstname: formValues.firstname,
                surname: formValues.surname,
                patronymic: formValues.patronymic,
                passportSeries: formValues.passportSeries,
                passportNumber: formValues.passportNumber,
                address: formValues.address,
                phone: formValues.phone.replace(/[^\d]/g, ""),
                fileData: employeePhoto,
                birthdate: formValues.birthdate,
                cityGuid: formValues.city,
                date: formValues.date?.format(),
                // guidUnreliable: uuidv4(),
                guidUnreliable: "",
                oldSurname: formValues.oldSurname,
                passportIssueDate: formValues.passportIssueDate,
            }
            try {
                await employeeAddPerformFetch(requestData).unwrap()
                openNotification(
                    "success",
                    "Готово",
                    "Сотрудник добавлен и отправлен на проверку в СБ"
                )
                close()
            } catch (error) {
                // eslint-disable-next-line no-console
                console.error(error)
            }
        })
    }, [
        close,
        currentSupplier.id,
        employeeAddPerformFetch,
        form,
        stateCommon.availableStores.length,
        stateCommon.checkStores,
        employeePhoto,
    ])

    return (
        <OutsourcingEmployeeAddComponent
            visible={viewAddEmployee}
            loading={loading}
            applyParameters={applyParameters}
            close={close}
            form={form}
            listCities={stateCommon.availableCities}
            title="Добавление сотрудника"
            setEmployeePhoto={setEmployeePhoto}
            employeePhoto={employeePhoto}
        />
    )
}
