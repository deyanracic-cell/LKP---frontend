import React from "react";
import { Table } from "antd";
import { noWrapTitle } from "modules/utils";
import { IApplicationsProps } from "types";
import "./style.css";

export const ApplicationsComponent: React.FC<IApplicationsProps> = (
  props: IApplicationsProps
) => {
  function getColumns() {
    const commonColumns = [
      {
        title: noWrapTitle("Заявка"),
        dataIndex: "name",
        key: "name",
        align: "left",
      },
      {
        title: noWrapTitle("Номер"),
        dataIndex: "number",
        key: "number",
        align: "left",
      },
      {
        title: noWrapTitle("Дата применения цены"),
        dataIndex: "date",
        key: "date",
        align: "left",
      },
    ];

    return commonColumns;
  }

  const columns = getColumns();

  return (
      <Table
        id="applications-table"
        loading={props.loading}
        //@ts-ignore
        columns={columns}
        dataSource={props.data}
        bordered
        size={"small"}
        pagination={false}
        sticky={true}
        expandable={{
          // expandedRowKeys:['Сформирована'],
          expandRowByClick: true
        }}
        onRow={(record, rowIndex) => {
          return {
            onDoubleClick: (event) => {
              props.rowOnClick(record, rowIndex as number);
            }, // click row
          };
        }}
      />
  );
};
