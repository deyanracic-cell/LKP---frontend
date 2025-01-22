/* eslint-disable */

import React from "react"
import "../styles.css"
import "./stylesSchdComm.css"
import { Table } from "antd"
import { ITableScheduleFormProps } from "types"
import { getColumnSearchProps } from "modules/utils"

export const TableScheduleForm: React.FC<ITableScheduleFormProps> = ({
    loading,
    tableContent,
    columnsAdd,
}) => {
    function getColumns() {
        const commonColumns = [
            {
                title: "Магазины",
                dataIndex: "store",
                align: "left",
                fixed: "left",
                width: 360,
                // @ts-ignore
                sorter: (a, b) => a.store.localeCompare(b.store),
                ...getColumnSearchProps("store", "Магазинов"),
            },
            ...columnsAdd,
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            className="schedule-table TableScheduleForm"
            id="schedule-table"
            loading={loading}
            columns={columns}
            dataSource={tableContent}
            bordered
            pagination={false}
            size="small"
            scroll={{ x: "max-content" }}
            // rowClassName={(record, index) =>
            //     `schedule-tr ${
            //         index % 2 === 0 ? "table-row-light" : "table-row-dark"
            //     }`
            // }
            sticky
        />
    )
}
