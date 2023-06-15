import { Table } from "antd";
import { IOutsourcingApplicationsComponentProps, IOutsourcingEmployeesComponentProps } from "types";
import { filterList, filterSearch, getColumnSearchProps } from "modules/utils";
import { IOutsourcingApplicationsTableRow, IOutsourcingEmployeesTableRow } from "api/outsourcing/types";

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
        sorter: (a:IOutsourcingEmployeesTableRow, b:IOutsourcingEmployeesTableRow) => a.employee.localeCompare(b.employee),
        ...getColumnSearchProps('employee', "сотрудника")
      },
      {
        title: "Город",
        dataIndex: "city",
        align: "left",
        fixed: "left",
        sorter: (a:IOutsourcingEmployeesTableRow, b:IOutsourcingEmployeesTableRow) => a.city.localeCompare(b.city),
        filters: filterList(props.filterListCity),
        filterSearch: (input: any, record: any) => filterSearch(input, record),
        onFilter: (value: string, record: IOutsourcingEmployeesTableRow) =>
          record.city === value,
      },
      {
        title: "Дата",
        dataIndex: "date",
        align: "left",
        fixed: "left",
        sorter: (a:IOutsourcingEmployeesTableRow, b:IOutsourcingEmployeesTableRow) => a.date.localeCompare(b.date),
      }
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
      // scroll={{ x: "max-content" }}
      rowKey={'employeeGuid'}
      // rowClassName={(record, index) =>
      //   "outsourcing-tr " +
      //   (index % 2 === 0 ? "table-row-light" : "table-row-dark")
      // }
      sticky={true}
    />
  );
};
