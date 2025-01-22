/* eslint-disable */

import React, { useEffect, useState } from "react"
import { Form } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { outsourcingApi } from "api/outsourcing/api"
import { IOutsourcingEmployeeUpdateRequest } from "api/outsourcing/types"
import { outsourcingActions } from "redux/actions"
import { OutsourcingEmployeeAddComponent } from "components/services/outsourcing/body/employees/add"
import { openNotification } from "modules/common"
import dayjs from "dayjs"

export const OutsourcingEmployeeEditContainer: React.FC = () => {
    const { currentEmployeeUpdateGuid, viewEditEmployee, employeePhoto } =
        useSelector((state: IRootState) => state.outsourcing)

    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )

    const {
        data: getCurrentEmployee,
        refetch: refreshCurrentEmployee,
        isFetching: loadingEmployees,
    } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery({
        supplierCode: currentSupplier.id,
        stores:
            stateCommon.checkStores.length !==
            stateCommon.availableStores.length
                ? stateCommon.checkStores.map((param) => param.id).join(",")
                : "None",
        returnFiles: true,
        employeeGuid: currentEmployeeUpdateGuid,
    })

    const dispatch = useAppDispatch()
    const [form] = Form.useForm()
    const [employeeUpdatePerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.updateOtsourcingEmployee.useMutation()
    const [formData, setFormData] = useState({})
    const [isRevision, setIsRevision] = useState(false)

    useEffect(() => {
        if (viewEditEmployee) {
            refreshCurrentEmployee()
        }
    }, [viewEditEmployee, refreshCurrentEmployee])
    useEffect(() => {
        if (getCurrentEmployee && viewEditEmployee) {
            form.setFieldsValue({
                // fileData: getCurrentEmployee?.data.tableContent[0].fileData,
                inn: getCurrentEmployee.data.tableContent[0].inn,
                surname: getCurrentEmployee.data.tableContent[0].surname,
                firstname: getCurrentEmployee.data.tableContent[0].firstname,
                patronymic: getCurrentEmployee.data.tableContent[0].patronymic,
                passportSeries:
                    getCurrentEmployee.data.tableContent[0].passportSeries,
                passportNumber:
                    getCurrentEmployee.data.tableContent[0].passportNumber,
                address: getCurrentEmployee.data.tableContent[0].address,
                phone: getCurrentEmployee.data.tableContent[0].phone,
                birthdate: dayjs(
                    getCurrentEmployee.data.tableContent[0].birthdate,
                    "DD.MM.YYYY"
                ),
                city: getCurrentEmployee.data.tableContent[0].city,
                date: dayjs(
                    getCurrentEmployee.data.tableContent[0].date,
                    "DD.MM.YYYY"
                ),
                oldSurname: getCurrentEmployee.data.tableContent[0].oldSurname,
                passportIssueDate: dayjs(
                    getCurrentEmployee.data.tableContent[0].passportIssueDate,
                    "YYYY.MM.DD"
                ),
            })
            setIsRevision(
                getCurrentEmployee.data.tableContent[0].statusName ===
                    "REVISION"
            )
            dispatch(
                outsourcingActions.setEmployeePhoto(
                    getCurrentEmployee.data.tableContent[0].fileData
                )
            )
        }
    }, [
        form,
        dispatch,
        getCurrentEmployee,
        refreshCurrentEmployee,
        viewEditEmployee,
    ])
    useEffect(() => {
        // cинхронизация Redux и локального состояния формы
        form.setFieldsValue(formData)
    }, [form, formData])

    const close = () => {
        form.resetFields()
        dispatch(outsourcingActions.setViewEditEmployee(false))
        dispatch(outsourcingActions.setEmployeePhoto(""))
    }

    const applyParameters = async () => {
        await form.validateFields()

        if (!employeePhoto) {
            openNotification(
                "warning",
                "Редактирование сотрудника",
                "Загрузите, пожалуйста фото"
            )
            return
        }

        const formValues = form.getFieldsValue()
        const matchingCity = stateCommon.availableCities.find(
            (city) => city.value === formValues.city
        )
        const cityValues = matchingCity ? matchingCity.id : formValues.city
        const requestData: IOutsourcingEmployeeUpdateRequest = {
            employeeGuid: currentEmployeeUpdateGuid,
            supplierCode: currentSupplier.id,
            stores:
                stateCommon.checkStores.length !==
                stateCommon.availableStores.length
                    ? stateCommon.checkStores.map((param) => param.id).join(",")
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
            birthdate: dayjs(formValues.birthdate).format("YYYY-MM-DD"),
            cityGuid: cityValues,
            date: dayjs(formValues.date).format("YYYY-MM-DD"),
            guidUnreliable: getCurrentEmployee
                ? getCurrentEmployee?.data.tableContent[0].guidUnreliable
                : "",

            oldSurname: formValues.oldSurname,
            passportIssueDate: formValues.passportIssueDate,
            checkID: getCurrentEmployee
                ? getCurrentEmployee?.data.tableContent[0].checkID
                : "",
            editMoreColumns: isRevision,
        }
        try {
            await employeeUpdatePerformFetch(requestData).unwrap()
            openNotification(
                "success",
                "Готово",
                "Информация о сотруднике обновлена"
            )
            close()
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <OutsourcingEmployeeAddComponent
            visible={viewEditEmployee}
            loading={loading || loadingEmployees}
            applyParameters={applyParameters}
            close={close}
            form={form}
            listCities={stateCommon.availableCities}
            title="Редактирование сотрудника"
            isRevision={!isRevision}
        />
    )
}
