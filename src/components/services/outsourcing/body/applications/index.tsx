/* eslint-disable */

import { FC, useEffect, useMemo, useState } from "react"
import { Button, Table } from "antd"
import { filterList, filterSearch } from "modules/utils"
import { IOutsourcingApplicationsTableRow } from "api/outsourcing/types"
import "./styles.css"

export interface IOutsourcingApplicationsComponentProps {
    tableContent: IOutsourcingApplicationsTableRow[]
    columnsAdd: any
    filterListTypeWork: string[]
    filterListDirection: string[]
    filterListShop: string[]
    clickApplicationAddRow: (record: IOutsourcingApplicationsTableRow) => void
    getAddressShop: (shop: string) => string
}

export const OutsourcingApplicationsComponent: FC<
    IOutsourcingApplicationsComponentProps
> = (props) => {
    const [columns, setColumns] = useState<any[]>()
    const [key, setKey] = useState(0)
    const getColumns = useMemo(() => {
        return [
            // т.к. у ячеек с датой строго задана ширина, то для фиксированных столбцов тоже нужно задать, иначе при изменении столбцов, будет каша
            {
                title: (
                    <p className="OutsourcingApplicationsComponent__headerTitle">
                        Магазины
                    </p>
                ),
                dataIndex: "shop",
                className: "outsorsing-table__shop",
                align: "left",
                ellipsis: true,
                fixed: "left",
                width: 150,
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow
                ) => a.shop.localeCompare(b.shop),
                filters: filterList(props.filterListShop),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingApplicationsTableRow
                ) => record.shop === value,
                render: (
                    shop: string,
                    record: IOutsourcingApplicationsTableRow
                ) => {
                    const addressName = props.getAddressShop(shop)
                    return (
                        <div
                            className="shop-table__position"
                            title={addressName || ""}
                        >
                            <p className="shop-table__text">{shop}</p>
                        </div>
                    )
                },
            },
            {
                title: (
                    <p className="OutsourcingApplicationsComponent__headerTitle">
                        Направление
                    </p>
                ),
                dataIndex: "direction",
                className: "outsorsing-table__direction",
                align: "left",
                ellipsis: true,
                width: 250,
                fixed: "left",
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow
                ) => a.direction.localeCompare(b.direction),
                filters: filterList(props.filterListDirection),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingApplicationsTableRow
                ) => record.direction === value,
            },
            {
                title: (
                    <p className="OutsourcingApplicationsComponent__headerTitle">
                        Вид работы
                    </p>
                ),
                dataIndex: "typeWork",
                align: "left",
                ellipsis: true,
                className: "outsorsing-table__typeWork",
                width: 280,
                fixed: "left",
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow
                ) => a.typeWork.localeCompare(b.typeWork),
                filters: filterList(props.filterListTypeWork),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingApplicationsTableRow
                ) => record.typeWork === value,
                render: (
                    typeWork: string,
                    record: IOutsourcingApplicationsTableRow
                ) => {
                    return (
                        <Button
                            type="link"
                            size="small"
                            className="OutsourcingApplicationsComponent__typeWorkBtn"
                            onClick={(event) => {
                                event.stopPropagation()
                                props.clickApplicationAddRow(record)
                            }}
                        >
                            {typeWork}
                        </Button>
                    )
                },
            },
            {
                title: (
                    <p className="OutsourcingApplicationsComponent__headerTitle">
                        Пол <br />
                        (м/ж)
                    </p>
                ),
                width: 105,
                dataIndex: "gender",
                className: "outsorsing-table__gender",
                align: "left",
                ellipsis: true,
                fixed: "left",
                filters: filterList(["М", "Ж"]),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingApplicationsTableRow
                ) => record.gender === value,
            },
            ...props.columnsAdd,
        ]
    }, [
        [
            props.filterListShop,
            props.filterListDirection,
            props.filterListTypeWork,
            props.columnsAdd,
        ],
    ])

    useEffect(() => {
        setColumns(getColumns)
        setKey((prev) => prev + 1)
    }, [props.tableContent, props.columnsAdd])

    return (
        <Table
            rowKey={key}
            className="outsourcing-table OutsourcingApplicationsComponent"
            id="outsourcing-table OutsourcingApplicationsComponent"
            columns={columns}
            dataSource={props.tableContent}
            pagination={false}
            size="small"
            scroll={{ x: "max-content" }}
            rowClassName="OutsourcingApplicationsComponent__tableRow"
            sticky={true}
        />
    )
}
