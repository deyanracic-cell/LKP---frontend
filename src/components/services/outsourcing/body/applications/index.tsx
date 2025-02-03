/* eslint-disable */

import "./styles.css"
import { Button, Table } from "antd"
import { IOutsourcingApplicationsComponentProps } from "types"
import { filterList, filterSearch } from "modules/utils"
import { IOutsourcingApplicationsTableRow } from "api/outsourcing/types"
import { useEffect, useMemo, useState } from "react"

export const OutsourcingApplicationsComponent: React.FC<
    IOutsourcingApplicationsComponentProps
> = (props) => {
    const [columns, setColums] = useState<any[]>()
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
        setColums(getColumns)
        setKey((prev) => prev + 1)
    }, [props.tableContent, props.columnsAdd])

    return (
        <Table
            rowKey={key}
            className="outsourcing-table OutsourcingApplicationsComponent"
            id="outsourcing-table OutsourcingApplicationsComponent"
            loading={props.loading}
            columns={columns}
            dataSource={props.tableContent}
            bordered={false}
            pagination={false}
            size="small"
            scroll={{ x: "max-content" }}
            // rowClassName={(record, index) =>
            //     "outsourcing-tr " +
            //     (index % 2 === 0 ? "table-row-light" : "table-row-dark")
            // }
            rowClassName="OutsourcingApplicationsComponent__tableRow"
            sticky={true}
        />
    )
}
