import { Dispatch, FC, SetStateAction, useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Form } from 'antd';
import { outsourcingApi } from 'api/outsourcing/api';
import {
    IOutsourcingAddDayEmployeeTableRow,
    IOutsourcingAddDayInfo,
    IOutsourcingApplicationAddDayRequest,
    IOutsourcingEmployeesTableRow,
} from 'api/outsourcing/types';
import { OutsourcingApplicationDayAddComponent } from 'components/services/outsourcing/body/applications/add/day';
import { EMPLOYEE_DELETION_ID } from 'const/constants';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import { openNotification } from 'modules/common';
import { checkTimeCrossing } from 'modules/utils';
import { outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';

import { getFormattedTime, getHoursFact, getHoursPlan, getNameGender } from '../utils';

// подключаем плагины
dayjs.extend(utc);
dayjs.extend(timezone);

interface IOutsourcingApplicationDayAddContainerProps {
    visible: boolean;
    setVisible: Dispatch<SetStateAction<boolean>>;
    addDayRecord: IOutsourcingAddDayInfo;
}

export const OutsourcingApplicationDayAddContainer: FC<
    IOutsourcingApplicationDayAddContainerProps
> = ({ visible, setVisible, addDayRecord }) => {
    const dispatch = useAppDispatch();
    const { applicationEmployeesByDate } = useSelector((state: IRootState) => state.outsourcing);
    const stateCommon = useSelector((state: IRootState) => state.common);
    const currentSupplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);
    const [form] = Form.useForm();
    const [filteredListEmployees, setFilteredListEmployees] = useState<
        IOutsourcingEmployeesTableRow[]
    >([]);
    const [tableEmployees, setTableEmployees] = useState<IOutsourcingAddDayEmployeeTableRow[]>([]);

    const [changeApplicationDay, { isLoading: isChangingApplicationDay }] =
        outsourcingApi.endpoints.addOutsourcingApplicationDay.useMutation();

    const {
        data: outsourcingEmployees,
        refetch: refetchOutsourcingEmployees,
        isFetching: isFetchingOutsourcingEmployees,
    } = outsourcingApi.endpoints.getOutsourcingEmployees.useQuery(
        {
            supplierCode: currentSupplierId,
            stores: addDayRecord?.shopId,
        },
        { skip: !visible && !Object.keys(addDayRecord)?.length },
    );

    useEffect(() => {
        const filteredEmployees =
            outsourcingEmployees?.data?.tableContent.filter(
                (employee) => employee.statusName === 'VERIFICATION_PASSED',
            ) || [];
        setFilteredListEmployees(filteredEmployees);
    }, [outsourcingEmployees]);

    const {
        data: applicationDayEmployees,
        refetch: refetchApplicationDayEmployees,
        isFetching: isFetchingApplicationDayEmployees,
    } = outsourcingApi.endpoints.getOutsourcingApplicationDayEmployees.useQuery(
        {
            supplierCode: currentSupplierId,
            store: addDayRecord?.shopId,
            direction: addDayRecord?.directionId,
            typeWork: addDayRecord?.typeWorkId,
            timeStart: getFormattedTime(addDayRecord?.date, addDayRecord?.timeStart),
            timeEnd: getFormattedTime(addDayRecord?.date, addDayRecord?.timeEnd),
            gender: getNameGender(addDayRecord?.gender),
            guidTask: addDayRecord?.guidTask,
            guidStringTask: Array.isArray(addDayRecord.guidStringTask)
                ? addDayRecord.guidStringTask.join(',')
                : addDayRecord.guidStringTask,
        },
        {
            skip: !visible && !addDayRecord?.date,
            refetchOnMountOrArgChange: true,
        },
    );

    useEffect(() => {
        if (visible && addDayRecord) {
            form.setFieldsValue({
                direction: addDayRecord.direction,
                store: addDayRecord.shop,
                typeWork: addDayRecord.typeWork,
                period: {
                    date: dayjs(addDayRecord.date),
                    time: [
                        dayjs(addDayRecord.timeStart, 'HH:mm:ss'),
                        dayjs(addDayRecord.timeEnd, 'HH:mm:ss'),
                    ],
                },
            });
        }
    }, [visible, addDayRecord, form]);

    useEffect(() => {
        if (visible) {
            refetchOutsourcingEmployees();
            refetchApplicationDayEmployees();
        }
    }, [refetchApplicationDayEmployees, refetchOutsourcingEmployees, visible]);

    useEffect(() => {
        if (!isFetchingApplicationDayEmployees && applicationDayEmployees) {
            form.setFieldValue('hoursPlan', getHoursPlan(applicationDayEmployees.data));
            form.setFieldValue('hoursFact', getHoursFact(applicationDayEmployees.data));

            if (applicationDayEmployees.data.length > 0) {
                setTableEmployees(applicationDayEmployees.data);

                form.setFieldsValue({
                    // если ранее был назначен неблагонадежный сотрудник, вычисляем его и рисуем его имя
                    employee: applicationDayEmployees.data.map((employeeData) => {
                        const isEmployeePresent = filteredListEmployees.some(
                            (emp) => emp.employeeGuid === employeeData.employeeGuid,
                        );

                        if (isEmployeePresent) {
                            return employeeData.employeeGuid || undefined;
                        }

                        return outsourcingEmployees?.data.tableContent.find(
                            (emp) => emp.employeeGuid === employeeData.employeeGuid,
                        )?.employee;
                    }),

                    // СКАЗАЛИ ВРЕМЕННО СКРЫТЬ
                    // comment: dataApplicationEmployees.data.map(
                    //     (employeeData) => employeeData.comment
                    // ),
                    // note: dataApplicationEmployees.data
                    //     .map((employeeData) => employeeData.comment)
                    //     .join(","),
                });
            } else {
                setTableEmployees([
                    {
                        key: 0,
                        timeStart: addDayRecord.timeStart,
                        timeEnd: addDayRecord.timeEnd,
                        timeWork: 0,
                        timeBreak: 0,
                        guidStringTask: addDayRecord.guidStringTask[0],
                    },
                ]);
            }
        }
    }, [
        isFetchingApplicationDayEmployees,
        applicationDayEmployees,
        form,
        filteredListEmployees,
        outsourcingEmployees?.data.tableContent,
        addDayRecord.timeStart,
        addDayRecord.timeEnd,
        addDayRecord.guidStringTask,
    ]);

    const close = () => {
        form.resetFields();
        setVisible(false);
    };

    const checkEmployeeAvailability = (
        employeeGuid: string | undefined,
        startTime: string,
        endTime: string,
        employeeName: string | undefined,
    ) => {
        if (!employeeGuid) {
            return true;
        }

        const guidStringTask = Array.isArray(addDayRecord.guidStringTask)
            ? addDayRecord.guidStringTask[0]
            : addDayRecord.guidStringTask;
        const employeesForCurrentTask = tableEmployees.filter(
            (employee) => employee.employeeGuid === employeeGuid,
        );
        const employeesByDate = applicationEmployeesByDate[addDayRecord.date] ?? [];
        const employeesForDay = employeesByDate.filter(
            (item) => item.guidEmployee === employeeGuid && item.guidStringTask !== guidStringTask,
        );

        if (employeesForCurrentTask.length === 0 && employeesForDay.length === 0) {
            return true; // сотрудник доступен, если не найден
        }

        const intervalsToCheck = [
            ...employeesForCurrentTask.map((e) => ({
                timeStart: e.timeStart,
                timeEnd: e.timeEnd,
            })),
            ...employeesForDay.map((e) => ({
                timeStart: e.timeStart,
                timeEnd: e.timeEnd,
            })),
        ];

        const showOverlapNotification = (timeStart: string, timeEnd: string) => {
            openNotification(
                'info',
                employeeName || '',
                `Сотрудник уже выбран в форме на время с ${dayjs(timeStart, 'HH:mm:ss').format(
                    'HH:mm:ss',
                )} до ${dayjs(timeEnd, 'HH:mm:ss').format('HH:mm:ss')}`,
            );
        };

        const hasOverlap = intervalsToCheck.some(
            ({ timeStart: existingStart, timeEnd: existingEnd }) => {
                const isOverlapping = checkTimeCrossing(
                    existingStart,
                    existingEnd,
                    startTime,
                    endTime,
                );

                if (isOverlapping) {
                    showOverlapNotification(existingStart, existingEnd);
                }

                return isOverlapping;
            },
        );

        return !hasOverlap;
    };

    const changeTableEmployee = useCallback(
        (
            index: number,
            employeeGuid: string | undefined,
            startTime: string,
            endTime: string,
            guidStringTask: string,
            employeeName: string | undefined,
        ) => {
            const updateEmployeeGuid = (guid: string) => {
                setTableEmployees((employees) =>
                    employees.map((employee) =>
                        employee.guidStringTask === guidStringTask
                            ? { ...employee, employeeGuid: guid }
                            : employee,
                    ),
                );
            };

            if (!employeeGuid) {
                updateEmployeeGuid('');
                return;
            }

            if (employeeGuid !== '') {
                const isAvailable = checkEmployeeAvailability(
                    employeeGuid,
                    startTime,
                    endTime,
                    employeeName,
                );

                if (isAvailable) {
                    const newData = [...tableEmployees];
                    newData[index] = {
                        ...newData[index],
                        employeeGuid,
                        timeStart: startTime,
                        timeEnd: endTime,
                        guidStringTask,
                    };
                    setTableEmployees(newData);
                    form.setFieldValue('hoursFact', getHoursFact(newData));
                } else {
                    updateEmployeeGuid('');
                    form.setFieldsValue({ employee: { [index]: null } });
                }
            }
        },
        [form, tableEmployees],
    );

    const applyParameters = useCallback(async () => {
        form.validateFields().then(async (formValues) => {
            const guidStringTask = Array.isArray(addDayRecord.guidStringTask)
                ? addDayRecord.guidStringTask[0]
                : addDayRecord.guidStringTask;

            const requestData: IOutsourcingApplicationAddDayRequest = {
                supplierCode: currentSupplierId,
                dateFrom: dayjs
                    .tz(formValues.period.starDate, 'Etc/GMT-10') // устанавливаем часово пояс
                    .startOf('day') // сбрасываем время на 00:00:00
                    .format(), // преобразуем в строку
                // харкожим - без таких преоразований в 1с не умеют работать с датой
                dateTo: dayjs
                    .tz(formValues.period.endDate, 'Etc/GMT-10')
                    .startOf('day') // сбрасываем время на 00:00:00
                    .format(), // преобразуем в строку
                // харкожим - без таких преоразований в 1с не умеют работать с датой
                stores:
                    stateCommon.checkStores.length !== stateCommon.availableStores.length
                        ? stateCommon.checkStores.map((param) => param.id).join(',')
                        : 'None',
                store: addDayRecord.shopId,
                direction: addDayRecord.directionId,
                typeWork: addDayRecord.typeWorkId,
                guidStringTask,
                guidTask: addDayRecord.guidTask,
                date: dayjs
                    .tz(formValues.period.date, 'Etc/GMT-10')
                    .startOf('day') // сбрасываем время на 00:00:00
                    .format(), // преобразуем в строку
                // харкожим - без таких преоразований в 1с не умеют работать с датой
                employees: tableEmployees.map((employee) => {
                    if (employee.employeeGuid === '') {
                        return {
                            ...employee,
                            employeeGuid: EMPLOYEE_DELETION_ID,
                        };
                    }
                    return employee;
                }),
            };
            try {
                await changeApplicationDay(requestData).unwrap();
                openNotification('success', 'Готово', 'Успешное изменение смены');
                close();
                dispatch(outsourcingActions.setReloadApplications(true));
                dispatch(outsourcingActions.setViewAppointmentCompletion(true));
            } catch (_error) {
                /* empty */
            }
        });
    }, [
        form,
        currentSupplierId,
        stateCommon.checkStores,
        stateCommon.availableStores.length,
        addDayRecord.shopId,
        addDayRecord.directionId,
        addDayRecord.typeWorkId,
        addDayRecord.guidStringTask,
        addDayRecord.guidTask,
        tableEmployees,
        changeApplicationDay,
        close,
        dispatch,
    ]);

    return (
        <OutsourcingApplicationDayAddComponent
            visible={visible}
            loading={isFetchingOutsourcingEmployees || isChangingApplicationDay}
            applyParameters={applyParameters}
            close={close}
            form={form}
            listEmployees={filteredListEmployees ?? []}
            addDayRecord={addDayRecord}
            tableEmployees={tableEmployees}
            changeTableEmployee={changeTableEmployee}
        />
    );
};
