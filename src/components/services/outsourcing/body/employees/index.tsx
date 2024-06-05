import { Button, Popconfirm, Table } from "antd";
import { IOutsourcingEmployeesComponentProps } from "types";
import { filterList, filterSearch, getColumnSearchProps } from "modules/utils";
import { IOutsourcingEmployeesTableRow } from "api/outsourcing/types";
import { DeleteOutlined } from "@ant-design/icons";

export const OutsourcingEmployeesComponent: React.FC<
  IOutsourcingEmployeesComponentProps
> = (props) => {
  function getColumns() {
    const commonColumns = [
      {
        title: "Сотрудник",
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
        title: "Город",
        dataIndex: "city",
        align: "left",
        fixed: "left",
        sorter: (
          a: IOutsourcingEmployeesTableRow,
          b: IOutsourcingEmployeesTableRow
        ) => a.city.localeCompare(b.city),
        filters: filterList(props.filterListCity),
        filterSearch: (input: any, record: any) => filterSearch(input, record),
        onFilter: (value: string, record: IOutsourcingEmployeesTableRow) =>
          record.city === value,
      },
      {
        title: "Дата рождения",
        dataIndex: "birthdate",
        align: "left",
        fixed: "left",
        sorter: (
          a: IOutsourcingEmployeesTableRow,
          b: IOutsourcingEmployeesTableRow
        ) => a.date.localeCompare(b.date),
      },
      {
        title: "Паспорт",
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
        title: "Телефон",
        dataIndex: "phone",
        align: "left",
        fixed: "left",
        ...getColumnSearchProps("phone", "по телефону"),
      },
      {
        title: "Работает с",
        dataIndex: "date",
        align: "left",
        fixed: "left",
        sorter: (
          a: IOutsourcingEmployeesTableRow,
          b: IOutsourcingEmployeesTableRow
        ) => a.date.localeCompare(b.date),
      },
      {
        title: "Статус СБ",
        dataIndex: "status",
        align: "left",
        fixed: "left",
        sorter: (
          a: IOutsourcingEmployeesTableRow,
          b: IOutsourcingEmployeesTableRow
        ) => a.employee.localeCompare(b.status.value),
        ...getColumnSearchProps("status", "статуса СБ"),
      },
      {
        title: "",
        dataIndex: "employeeGuid",
        align: "center",
        width: 60,
        render: (
          employeeGuid: string,
          record: IOutsourcingEmployeesTableRow
        ) => {
          return (
            <Popconfirm
              title={`Деактивировать сотрудника ${record.employee}?`}
              okText="Да"
              cancelText="Отмена"
              onConfirm={() => {
                props.deleteEmployee(record);
              }}
            >
              <Button
                // size="small"
                className="red"
                icon={<DeleteOutlined rev={undefined} />}
                shape="circle"
              />
            </Popconfirm>
          );
        },
      },
    ];

    return commonColumns;
  }

  const columns = getColumns();

  return (
    <Table
      className="employees-table"
      id="employees-table"
      loading={props.loading}
      //@ts-ignore
      columns={columns}
      dataSource={props.tableContent}
      bordered
      pagination={false}
      size={"small"}
      rowKey={"employeeGuid"}
      sticky={true}
    />
  );
};
