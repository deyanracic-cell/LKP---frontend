import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Form } from 'antd';
import { outsourcingApi } from 'api/outsourcing/api';
import {
    IOutsourcingEmployeesTableRow,
    IOutsourcingEmployeeUpdateRequest,
} from 'api/outsourcing/types';
import { OutsourcingEmployeeAddComponent } from 'components/services/outsourcing/body/employees/add';
import dayjs from 'dayjs';
import { openNotification } from 'modules/common';
import { outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { IFormItemRevision } from 'types';

const formItemRevisionInitValue: IFormItemRevision = {
    fileData: false,
    surname: false,
    oldSurname: false,
    firstname: false,
    patronymic: false,
    birthdate: false,
    documentType: false,
    passportSeries: false,
    passportNumber: false,
    passportIssueDate: false,
    inn: false,
    phone: false,
    address: false,
    city: false,
    date: false,
};

const changeFormItemRevisionValues = (statusName: string) => {
    if (statusName === 'WAITING_CHECKING' || statusName === 'UNKNOWN') {
        return {
            ...formItemRevisionInitValue,
            surname: true,
            oldSurname: true,
            firstname: true,
            patronymic: true,
            birthdate: true,
            passportSeries: true,
            passportNumber: true,
            passportIssueDate: true,
            inn: true,
            address: true,
            documentType: true,
        };
    }

    if (statusName === 'VERIFICATION_PASSED') {
        return {
            ...formItemRevisionInitValue,
            inn: true,
            documentType: true,
        };
    }

    if (statusName === 'REJECTION') {
        const allDisabledObj: IFormItemRevision = {} as IFormItemRevision;
        Object.keys(formItemRevisionInitValue).forEach((key) => {
            allDisabledObj[key as keyof IFormItemRevision] = true;
        });

        return allDisabledObj;
    }

    return formItemRevisionInitValue;
};

/** Поля, при изменении которых запускается проверка СБ */
const SB_CHECK_FIELDS: ReadonlyArray<keyof IOutsourcingEmployeesTableRow> = [
    'surname',
    'firstname',
    'patronymic',
    'birthdate',
    'passportSeries',
    'passportNumber',
    'passportIssueDate',
];

/** Проверяет, изменилось ли хотя бы одно из полей, запускающих проверку СБ */
const hasFieldsChanged = (
    original: IOutsourcingEmployeesTableRow | undefined,
    formValues: Record<string, unknown>,
): boolean => {
    if (!original) return false;
    return SB_CHECK_FIELDS.some((field) => {
        const originalVal = original[field];
        const currentVal = formValues[field];
        if (field === 'birthdate') {
            const origStr = originalVal
                ? dayjs(originalVal, 'DD.MM.YYYY').format('YYYY-MM-DD')
                : '';
            const currStr = currentVal ? dayjs(currentVal as dayjs.Dayjs).format('YYYY-MM-DD') : '';
            return origStr !== currStr;
        }
        if (field === 'passportIssueDate') {
            const origStr = originalVal
                ? dayjs(originalVal, 'YYYY.MM.DD').format('YYYY-MM-DD')
                : '';
            const currStr = currentVal ? dayjs(currentVal as dayjs.Dayjs).format('YYYY-MM-DD') : '';
            return origStr !== currStr;
        }
        return String(originalVal ?? '').trim() !== String(currentVal ?? '').trim();
    });
};

/** Определяет, нужно ли запускать проверку СБ: статус должен быть REVISION или VERIFICATION_PASSED и хотя бы одно триггерное поле изменено */
const getEditMoreColumns = (
    statusName: string,
    original: IOutsourcingEmployeesTableRow | undefined,
    formValues: Record<string, unknown>,
): boolean => {
    if (statusName !== 'REVISION' && statusName !== 'VERIFICATION_PASSED') return false;
    return hasFieldsChanged(original, formValues);
};

export const OutsourcingEmployeeEditContainer = () => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm();
    const { currentEmployeeUpdateGuid, viewEditEmployee } = useSelector(
        (state: IRootState) => state.outsourcing,
    );
    const stateCommon = useSelector((state: IRootState) => state.common);
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier);

    const {
        data: getCurrentEmployee,
        isFetching: loadingEmployees,
        refetch: refreshCurrentEmployee,
    } = outsourcingApi.endpoints.getOutsourcingEmployees.useQuery({
        supplierCode: currentSupplier.id,
        stores:
            stateCommon.checkStores.length !== stateCommon.availableStores.length
                ? stateCommon.checkStores
                      .map((param) => {
                          return param.id;
                      })
                      .join(',')
                : 'None',
        returnFiles: true,
        employeeGuid: currentEmployeeUpdateGuid,
    });

    useEffect(() => {
        if (viewEditEmployee) {
            refreshCurrentEmployee();
        }
    }, [viewEditEmployee, refreshCurrentEmployee]);

    const [employeeUpdatePerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.updateOtsourcingEmployee.useMutation();

    const [formItemRevision, setFormItemRevision] =
        useState<IFormItemRevision>(formItemRevisionInitValue);
    const [employeePhoto, setEmployeePhoto] = useState<null | string>(null);

    const formatPhoneForMaskedInput = useCallback((rawPhone: string): string => {
        if (!rawPhone) return rawPhone;
        const digitsOnly = rawPhone.replace(/\D/g, '');
        let formattedPhone = digitsOnly;

        if (
            (digitsOnly.length === 11 && digitsOnly.startsWith('7')) ||
            digitsOnly.startsWith('8')
        ) {
            formattedPhone = `+7 ${digitsOnly.substring(1, 4)} ${digitsOnly.substring(4, 7)} ${digitsOnly.substring(7, 9)} ${digitsOnly.substring(9, 11)}`;
        } else if (digitsOnly.length === 10 && digitsOnly.startsWith('9')) {
            formattedPhone = `+7 ${digitsOnly.substring(0, 3)} ${digitsOnly.substring(3, 6)} ${digitsOnly.substring(6, 8)} ${digitsOnly.substring(8, 10)}`;
        }

        return formattedPhone;
    }, []);

    useEffect(() => {
        if (
            getCurrentEmployee?.data?.tableContent &&
            getCurrentEmployee?.data?.tableContent?.length > 0 &&
            viewEditEmployee
        ) {
            const employeeData = getCurrentEmployee.data.tableContent[0];
            const formattedPhone = formatPhoneForMaskedInput(employeeData?.phone || '');
            form.setFieldsValue({
                inn: employeeData?.inn || '',
                surname: employeeData?.surname || '',
                firstname: employeeData?.firstname || '',
                patronymic: employeeData?.patronymic || '',
                passportSeries: employeeData?.passportSeries || '',
                passportNumber: employeeData?.passportNumber || '',
                address: employeeData?.address || '',
                phone: formattedPhone,
                birthdate: dayjs(employeeData?.birthdate || '', 'DD.MM.YYYY'),
                city: employeeData?.city || '',
                date: dayjs(employeeData?.date || '', 'DD.MM.YYYY'),
                oldSurname: employeeData?.oldSurname || '',
                passportIssueDate: dayjs(employeeData?.passportIssueDate || '', 'YYYY.MM.DD'),
                documentType: employeeData?.documentType || null,
            });
            setFormItemRevision(changeFormItemRevisionValues(employeeData?.statusName || ''));
            setEmployeePhoto(employeeData?.fileData || '');
        }
    }, [
        form,
        setEmployeePhoto,
        getCurrentEmployee,
        viewEditEmployee,
        currentEmployeeUpdateGuid,
        formatPhoneForMaskedInput,
    ]);

    const close = useCallback(() => {
        form.resetFields();
        dispatch(outsourcingActions.setViewEditEmployee(false));
        setEmployeePhoto(null);
    }, [dispatch, form]);

    const applyParameters = useCallback(async () => {
        await form.validateFields();
        if (!employeePhoto) {
            openNotification('warning', 'Редактирование сотрудника', 'Загрузите, пожалуйста фото');
            return;
        }

        const formValues = form.getFieldsValue();
        const matchingCity = stateCommon.availableCities.find((city) => {
            return city.value === formValues.city;
        });
        const cityValues = matchingCity ? matchingCity.id : formValues.city;
        const employeeData = getCurrentEmployee?.data?.tableContent[0];
        const requestData: IOutsourcingEmployeeUpdateRequest = {
            employeeGuid: currentEmployeeUpdateGuid,
            supplierCode: currentSupplier.id,
            stores:
                stateCommon.checkStores.length !== stateCommon.availableStores.length
                    ? stateCommon.checkStores
                          .map((param) => {
                              return param.id;
                          })
                          .join(',')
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
            fileData: employeePhoto || '',
            birthdate: dayjs(formValues.birthdate).format('YYYY-MM-DD'),
            cityGuid: cityValues,
            date: dayjs(formValues.date).format('YYYY-MM-DD'),
            guidUnreliable: employeeData?.guidUnreliable || '',
            oldSurname: formValues.oldSurname,
            passportIssueDate: formValues.passportIssueDate,
            checkID: employeeData?.checkID || '',
            editMoreColumns: getEditMoreColumns(
                employeeData?.statusName || '',
                employeeData,
                formValues,
            ),
            documentType: formValues.documentType,
        };
        try {
            await employeeUpdatePerformFetch(requestData).unwrap();
            openNotification('success', 'Готово', 'Информация о сотруднике обновлена');
            close();
            dispatch(outsourcingActions.setReloadEmployees(true));
        } catch {
            /* empty */
        }
    }, [
        form,
        employeePhoto,
        stateCommon.availableCities,
        stateCommon.checkStores,
        stateCommon.availableStores.length,
        getCurrentEmployee?.data?.tableContent,
        currentEmployeeUpdateGuid,
        currentSupplier.id,
        employeeUpdatePerformFetch,
        close,
        dispatch,
    ]);

    return (
        <OutsourcingEmployeeAddComponent
            visible={viewEditEmployee}
            loading={loading || loadingEmployees}
            applyParameters={applyParameters}
            close={close}
            form={form}
            listCities={stateCommon.availableCities}
            title="Редактирование сотрудника"
            formItemRevision={formItemRevision}
            setEmployeePhoto={setEmployeePhoto}
            employeePhoto={employeePhoto}
        />
    );
};
