import { Button, Form, Popconfirm, Row, Space, Table } from 'antd'
import { IOutsourcingEmployeesComponentProps } from 'types'
import { filterList, filterSearch, getColumnSearchProps } from 'modules/utils'
import { IOutsourcingEmployeeUpdateRequest, IOutsourcingEmployeesTableRow } from 'api/outsourcing/types'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { useCallback, useState } from 'react'
import { OutsourcingEmployeeAddComponent } from './add'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { useAppDispatch } from 'redux/store'
import { outsourcingApi } from 'api/outsourcing/api'
import { outsourcingActions } from 'redux/actions'
import { openNotification } from 'modules/common'
import dayjs from 'dayjs'

export const OutsourcingEmployeesComponent: React.FC<
    IOutsourcingEmployeesComponentProps
> = (props) => {

    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    );
    const stateCommon = useSelector((state: IRootState) => state.common);
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )

    const dispatch = useAppDispatch();
    const [employeeUpdatePerformFetch, { isLoading: loading }] = outsourcingApi.endpoints.updateOtsourcingEmployee.useMutation();

    const [form] = Form.useForm();
    const [currentEmployeeGuid, setCurrentEmployeeGuid] = useState<string>('')
    
    const editEmployee = useCallback(function(record: IOutsourcingEmployeesTableRow) {
        setCurrentEmployeeGuid(record.employeeGuid);
        form.setFieldsValue({
            inn: record.inn,
            surname: record.surname,
            firstname: record.firstname,
            patronymic: record.patronymic,
            passportSeries: record.passportSeries,
            passportNumber: record.passportNumber,
            address: record.address,
            phone: record.phone,
            birthdate: dayjs(record.birthdate, 'DD.MM.YYYY'),
            city: record.city,
            date: dayjs(record.date, 'DD.MM.YYYY'),
        });
        dispatch(outsourcingActions.setViewEditEmployee(true));
    }, []);
    function getColumns() {
        const commonColumns = [
            {
                title: 'Сотрудник',
                dataIndex: 'employee',
                align: 'left',
                fixed: 'left',
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.employee.localeCompare(b.employee),
                ...getColumnSearchProps('employee', 'сотрудника'),
            },
            {
                title: 'Город',
                dataIndex: 'city',
                align: 'left',
                fixed: 'left',
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.city.localeCompare(b.city),
                filters: filterList(props.filterListCity),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingEmployeesTableRow
                ) => record.city === value,
            },
            {
                title: 'Дата рождения',
                dataIndex: 'birthdate',
                align: 'left',
                fixed: 'left',
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.date.localeCompare(b.date),
            },
            {
                title: 'Паспорт',
                dataIndex: 'passport',
                align: 'left',
                fixed: 'left',
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.passport.localeCompare(b.passport),
                ...getColumnSearchProps('passport', 'по паспорту'),
            },
            {
                title: 'ИНН',
                dataIndex: 'inn',
                align: 'left',
                fixed: 'left',
                ...getColumnSearchProps('inn', 'по ИНН'),
            },
            {
                title: 'Телефон',
                dataIndex: 'phone',
                align: 'left',
                fixed: 'left',
                ...getColumnSearchProps('phone', 'по телефону'),
            },
            {
                title: 'Работает с',
                dataIndex: 'date',
                align: 'left',
                fixed: 'left',
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.date.localeCompare(b.date),
            },
            // {
            //     title: 'Статус СБ',
            //     dataIndex: 'status',
            //     align: 'left',
            //     fixed: 'left',
            //     sorter: (
            //         a: IOutsourcingEmployeesTableRow,
            //         b: IOutsourcingEmployeesTableRow
            //     ) => a.employee.localeCompare(b.status.value),
            //     ...getColumnSearchProps('status', 'статуса СБ'),
            // },
            {
                title: 'Статус СБ',
                dataIndex: 'status',
                align: 'left',
                fixed: 'left',
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.employee.localeCompare(b.status),
                ...getColumnSearchProps('status', 'статуса СБ'),
            },
            {
                title: 'Комментарий СБ',
                dataIndex: 'reasonForRevision',
                align: 'left',
                fixed: 'left',
            },
            {
                title: '',
                dataIndex: 'employeeGuid',
                align: 'center',
                width: 100,
                render: (
                    employeeGuid: string,
                    record: IOutsourcingEmployeesTableRow
                ) => {
                    return (
                        <Space size={'small'}>
                            
                            <Button
                                className={
                                    record.statusName === 'REVISION'
                                        ? 'green'
                                        : 'gray'
                                }
                                icon={<EditOutlined rev={undefined} />}
                                shape="circle"
                                disabled={record.statusName !== 'REVISION'}
                                onClick={() => {
                                    console.log('employeeGuid', employeeGuid)
                                    console.log('record', record)
                                  editEmployee(record);
                                }}
                            />

                            <Popconfirm
                                title={`Деактивировать сотрудника ${record.employee}?`}
                                okText="Да"
                                cancelText="Отмена"
                                onConfirm={() => props.deleteEmployee(record)}
                                onPopupClick={(event) => event.stopPropagation()}
                            >
                                <Button
                                    // size="small"
                                    className="red"
                                    icon={<DeleteOutlined rev={undefined} />}
                                    shape="circle"
                                    onClick={(event) => event.stopPropagation()}
                                />
                            </Popconfirm>
                        </Space>
                    )
                },
            },
        ]

        return commonColumns
    }
    const columns = getColumns()

    const close = useCallback(() => {
        form.resetFields();
        dispatch(outsourcingActions.setViewEditEmployee(false));
        dispatch(outsourcingActions.setEmployeePhoto(''));
    }, [dispatch, form]);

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
                employeeGuid: currentEmployeeGuid,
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
                date: formValues.date,
            }
            console.log('requestData', requestData)
            try {
                await employeeUpdatePerformFetch(requestData).unwrap() // запрос к api для обновления сотрудника
                openNotification(
                    'success',
                    'Готово',
                    'Информация о сотруднике обновлена'
                )
                close() 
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
        currentEmployeeGuid
    ])




    return (
        <>
            <Table
                className="employees-table"
                id="employees-table"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.tableContent}
                bordered
                pagination={false}
                size={'small'}
                rowKey={'employeeGuid'}
                sticky={true}
            />
            <OutsourcingEmployeeAddComponent
                visible={stateOutsourcing.viewEditEmployee}
                loading={loading}
                applyParameters={applyParameters}
                close={close}
                form={form}
                listCities={stateCommon.availableCities}
                title="Редактирование сотрудника"
            />
        </>
    )
}
