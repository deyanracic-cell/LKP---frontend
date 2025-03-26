/* eslint-disable */

import { Button, Table } from "antd"
import { IOutsourcingPretensionsComponentProps } from "types"
import { filterList, filterSearch, getColumnSearchProps } from "modules/utils"
import { IOutsourcingPretensionsTableRow } from "api/outsourcing/types"
import "./style.css"

export const OutsourcingPretensionsComponent: React.FC<
    IOutsourcingPretensionsComponentProps
> = (props) => {
    function getColumns() {
        const commonColumns = [
            {
                title: "Документ",
                dataIndex: "name",
                align: "left",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionsTableRow,
                    b: IOutsourcingPretensionsTableRow
                ) => a.name.localeCompare(b.name),
                render: (
                    name: string,
                    record: IOutsourcingPretensionsTableRow,
                    rowIndex: Number
                ) => {
                    return (
                        <Button
                            type="link"
                            size="small"
                            style={{
                                padding: 0,
                                whiteSpace: "break-spaces",
                                width: "80%",
                                textAlign: "left",
                            }}
                            onClick={(event) => {
                                event.stopPropagation()
                                props.pretensionInfo(record, rowIndex as number)
                            }}
                        >
                            {name}
                        </Button>
                    )
                },
                ...getColumnSearchProps("name", "документа"),
            },
            {
                title: "Дата",
                dataIndex: "date",
                align: "left",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionsTableRow,
                    b: IOutsourcingPretensionsTableRow
                ) => a.date.localeCompare(b.date),
            },
            {
                title: "Магазин",
                dataIndex: "shop",
                align: "left",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionsTableRow,
                    b: IOutsourcingPretensionsTableRow
                ) => a.shop.localeCompare(b.shop),
                filters: filterList(props.filterListShop),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingPretensionsTableRow
                ) => record.shop === value,
            },
            {
                title: "Номер",
                dataIndex: "number",
                align: "right",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionsTableRow,
                    b: IOutsourcingPretensionsTableRow
                ) => a.number.localeCompare(b.number),
                ...getColumnSearchProps("number", "по номеру"),
            },
            {
                title: "Ответственный",
                dataIndex: "responsible",
                align: "left",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionsTableRow,
                    b: IOutsourcingPretensionsTableRow
                ) => a.responsible.localeCompare(b.responsible),
                filters: filterList(props.filterListResponsible),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingPretensionsTableRow
                ) => record.responsible === value,
            },
            {
                title: "Статус",
                dataIndex: "status",
                align: "left",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionsTableRow,
                    b: IOutsourcingPretensionsTableRow
                ) => a.status.localeCompare(b.status),
                filters: filterList(props.filterListStatus),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingPretensionsTableRow
                ) => record.status === value,
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            className="pretensions-table"
            id="pretensions-table"
            loading={props.loading}
            //@ts-ignore
            columns={columns}
            dataSource={props.tableContent}
            bordered
            pagination={false}
            size={"small"}
            rowKey={"guid"}
            sticky={true}
            scroll={{ x: "max-content" }}
        />
    )
}
