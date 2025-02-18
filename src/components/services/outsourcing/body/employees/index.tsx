/* eslint-disable */

import { Button, Popconfirm, Space, Table, Tooltip } from "antd"
import { IOutsourcingEmployeesComponentProps } from "types"
import { filterList, filterSearch, getColumnSearchProps } from "modules/utils"
import { IOutsourcingEmployeesTableRow } from "api/outsourcing/types"
import { DeleteOutlined, EditOutlined } from "@ant-design/icons"
import { OutsourcingEmployeeEditContainer } from "containers/services/outsourcing/body/employees/edit"
import { ButtonActionIcon } from "components/ui/buttonActionIcon/buttonActionIcon"
import { ReactComponent as EditIcon } from "icons/edit-icon.svg"
import { ReactComponent as CancelIcon } from "icons/cancel-icon.svg"

export const OutsourcingEmployeesComponent: React.FC<
    IOutsourcingEmployeesComponentProps
> = (props) => {
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Сотрудник
                    </p>
                ),
                dataIndex: "employee",
                align: "left",
                fixed: "left",
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.employee.localeCompare(b.employee),
                ...getColumnSearchProps("employee", "сотрудника"),
            },
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Город
                    </p>
                ),
                dataIndex: "city",
                align: "left",
                fixed: "left",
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
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Дата рождения
                    </p>
                ),
                dataIndex: "birthdate",
                align: "left",
                fixed: "left",
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.date.localeCompare(b.date),
            },
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Паспорт
                    </p>
                ),
                dataIndex: "passport",
                align: "left",
                fixed: "left",
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.passport.localeCompare(b.passport),
                ...getColumnSearchProps("passport", "по паспорту"),
            },
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        ИНН
                    </p>
                ),
                dataIndex: "inn",
                align: "left",
                fixed: "left",
                ...getColumnSearchProps("inn", "по ИНН"),
            },
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Телефон
                    </p>
                ),
                dataIndex: "phone",
                align: "left",
                fixed: "left",
                ...getColumnSearchProps("phone", "по телефону"),
            },
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Работает с
                    </p>
                ),
                dataIndex: "date",
                align: "left",
                fixed: "left",
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.date.localeCompare(b.date),
            },
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Статус СБ
                    </p>
                ),
                dataIndex: "status",
                align: "left",
                fixed: "left",
                sorter: (
                    a: IOutsourcingEmployeesTableRow,
                    b: IOutsourcingEmployeesTableRow
                ) => a.employee.localeCompare(b.status),
                ...getColumnSearchProps("status", "статуса СБ"),
            },
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Комментарий СБ
                    </p>
                ),
                dataIndex: "reasonForRevision",
                align: "left",
                fixed: "left",
            },
            {
                title: (
                    <p className="OutsourcingEmployeesComponent__tableHeadTitle">
                        Ред./Удалить
                    </p>
                ),
                dataIndex: "employeeGuid",
                align: "center",
                width: 100,
                render: (
                    employeeGuid: string,
                    record: IOutsourcingEmployeesTableRow
                ) => {
                    return (
                        <Space size="small">
                            {/* <Button
                                className={
                                    record.statusName === "REVISION"
                                        ? "green"
                                        : "gray"
                                }
                                icon={<EditOutlined rev={undefined} />}
                                shape="circle"
                                onClick={() => {
                                    props.editEmployee(record.employeeGuid)
                                }}
                            /> */}
                            <ButtonActionIcon
                                title="Редактировать сотрудника"
                                key="edit"
                                // className="action-accept"
                                className={
                                    record.statusName === "REVISION"
                                        ? "action-error"
                                        : "action-accept"
                                }
                                icon={<EditIcon />}
                                onClick={() => {
                                    props.editEmployee(record.employeeGuid)
                                }}
                            />

                            <Popconfirm
                                title={`Деактивировать сотрудника ${record.employee}?`}
                                okText="Да"
                                cancelText="Отмена"
                                onConfirm={() => props.deleteEmployee(record)}
                                onPopupClick={(event) =>
                                    event.stopPropagation()
                                }
                            >
                                {/* <Button
                                    className="red"
                                    icon={<DeleteOutlined rev={undefined} />}
                                    shape="circle"
                                    onClick={(event) => event.stopPropagation()}
                                /> */}

                                <ButtonActionIcon
                                    key="cancel"
                                    title="Удалить сотрудника"
                                    className="action-cancel"
                                    icon={<CancelIcon />}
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
    return (
        <>
            <Table
                className="employees-table OutsourcingEmployeesComponent"
                id="employees-table OutsourcingEmployeesComponent"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.tableContent}
                pagination={false}
                rowClassName="OutsourcingEmployeesComponent__tableRow"
                size="small"
                // rowKey="employeeGuid" // должен быть уникальным, иначе какой смысл?
                sticky
            />
            <OutsourcingEmployeeEditContainer />
        </>
    )
}
