import { Button, Popconfirm, Row, Space, Table } from 'antd'
import { IOutsourcingEmployeesComponentProps } from 'types'
import { filterList, filterSearch, getColumnSearchProps } from 'modules/utils'
import { IOutsourcingEmployeeUpdateRequest, IOutsourcingEmployeesTableRow } from 'api/outsourcing/types'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { OutsourcingEmployeeEditContainer } from 'containers/services/outsourcing/body/employees/edit'
import { useCallback, useState } from 'react'
import './styles.css'

export const OutsourcingEmployeesComponent: React.FC<
    IOutsourcingEmployeesComponentProps
> = (props) => {

    const [visible, setVisible] = useState(false)
    const [selectedEmployee, setSelectedEmployee] =
        useState({
            address:"",
            birthdate:"",
            city:"",
            cityGuid:"",
            date:"",
            employee:"", 

        employeeGuid: "",
            phone:"",
            passportNumber:"",
            passportSeries: "",
            patronymic: "",
            surname: "",
            fileData: "",
            reasonForRevision: "",
            status: "",
            statusName: ""
        })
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
                            
                            {/* <Button
                                className={
                                    record.statusName === 'REVISION'
                                        ? 'green'
                                        : 'gray'
                                }
                                icon={<EditOutlined rev={undefined} />}
                                shape="circle"
                                disabled={record.statusName !== 'REVISION'}
                                onClick={() => {
                                  props.editEmployee(record);
                                }}
                            /> */}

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

    const showModal = useCallback((record: any) => {
        setSelectedEmployee(record)
        setVisible(true)
    }, [])

    const handleCancel = () => {
        setVisible(false);
    }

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
                rowClassName={(record) => {
                    return record.status === 'Отправлено на доработку' ? 'employess__row_pointer' : ''
                }}
                //реализовать открытие модалки
                onRow={(record) => ({
                    onClick: () => {
                        if(record.status === 'Отправлено на доработку') {
                            showModal(record)
                        }
                    },
                })}
            />
            <OutsourcingEmployeeEditContainer
                visible={visible}
                onClose={handleCancel}
                employeeData={selectedEmployee}
            />
        </>
    )
}
