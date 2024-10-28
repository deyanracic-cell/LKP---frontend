import { useEffect, useState } from 'react'
import { Form } from 'antd'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { useAppDispatch } from 'redux/store'
import { outsourcingApi } from 'api/outsourcing/api'
import { IOutsourcingEmployeeUpdateRequest } from 'api/outsourcing/types'
import { outsourcingActions } from 'redux/actions'
import { OutsourcingEmployeeAddComponent } from 'components/services/outsourcing/body/employees/add'
import { openNotification } from 'modules/common'
import dayjs from 'dayjs'

export const OutsourcingEmployeeEditContainer: React.FC = () => {
    const { viewEditEmployee, currentEmployeeUpdate, employeePhoto } =
        useSelector((state: IRootState) => state.outsourcing)
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const dispatch = useAppDispatch()
    const [form] = Form.useForm()
    const [employeeUpdatePerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.updateOtsourcingEmployee.useMutation()
    const [formData, setFormData] = useState({
        inn: currentEmployeeUpdate.inn,
        surname: currentEmployeeUpdate.surname,
        firstname: currentEmployeeUpdate.firstname,
        patronymic: currentEmployeeUpdate.patronymic,
        passportSeries: currentEmployeeUpdate.passportSeries,
        passportNumber: currentEmployeeUpdate.passportNumber,
        address: currentEmployeeUpdate.address,
        phone: currentEmployeeUpdate.phone,
        birthdate: dayjs(currentEmployeeUpdate.birthdate, 'DD.MM.YYYY'),
        city: currentEmployeeUpdate.city,
        date: dayjs(currentEmployeeUpdate.date, 'DD.MM.YYYY'),
        oldSurname: currentEmployeeUpdate.oldSurname,
        passportIssueDate: dayjs(
            currentEmployeeUpdate.passportIssueDate,
            'YYYY.MM.DD'
        ),
    })
    useEffect(() => {
        form.setFieldsValue({
            inn: currentEmployeeUpdate.inn,
            surname: currentEmployeeUpdate.surname,
            firstname: currentEmployeeUpdate.firstname,
            patronymic: currentEmployeeUpdate.patronymic,
            passportSeries: currentEmployeeUpdate.passportSeries,
            passportNumber: currentEmployeeUpdate.passportNumber,
            address: currentEmployeeUpdate.address,
            phone: currentEmployeeUpdate.phone,
            birthdate: dayjs(currentEmployeeUpdate.birthdate, 'DD.MM.YYYY'),
            city: currentEmployeeUpdate.city,
            date: dayjs(currentEmployeeUpdate.date, 'DD.MM.YYYY'),
            oldSurname: currentEmployeeUpdate.oldSurname,
            passportIssueDate: dayjs(
                currentEmployeeUpdate.passportIssueDate,
                'YYYY.MM.DD'
            ),
        })
    }, [currentEmployeeUpdate])
    useEffect(() => {
        // cинхронизация Redux и локального состояния формы
        form.setFieldsValue(formData)
    }, [form, formData])


    const close = () => {
        form.resetFields()
        dispatch(outsourcingActions.setViewEditEmployee(false))
        dispatch(outsourcingActions.setEmployeePhoto(''))
    }

    const applyParameters = async () => {
        await form.validateFields()

        // временно отключаем пока не будет приходит фото с бека
        // if (!employeePhoto) {
        //     openNotification(
        //         'warning',
        //         'Редактирование сотрудника',
        //         'Укажите, пожалуйста, фото, если необходимо'
        //     )
        //     return
        // }

        const formValues = form.getFieldsValue()
        const matchingCity = stateCommon.availableCities.find(
            (city) => city.value === formValues.city
        )
        const cityValues = matchingCity ? matchingCity.id : formValues.city
        const requestData: IOutsourcingEmployeeUpdateRequest = {
            employeeGuid: currentEmployeeUpdate.employeeGuid,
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
            fileData: employeePhoto,
            birthdate: formValues.birthdate,
            cityGuid: cityValues,
            date: formValues.date,
            guidUnreliable: currentEmployeeUpdate.guidUnreliable,
            oldSurname: formValues.oldSurname,
            passportIssueDate: formValues.passportIssueDate,
            checkID: currentEmployeeUpdate.checkID,
        }

        try {
            await employeeUpdatePerformFetch(requestData).unwrap()
            openNotification(
                'success',
                'Готово',
                'Информация о сотруднике обновлена'
            )
            close()
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <OutsourcingEmployeeAddComponent
            visible={viewEditEmployee}
            loading={loading}
            applyParameters={applyParameters}
            close={close}
            form={form}
            listCities={stateCommon.availableCities}
            title="Редактирование сотрудника"
        />
    )
}
