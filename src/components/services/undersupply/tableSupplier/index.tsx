/* eslint-disable */

import "./styles.css"
import { Spin, Table, Tooltip } from "antd"
import { ActionsColumnsType, IValue, TableSupplierFormPropsType } from "types"
import { ReactComponent as AcceptIcon } from "icons/ok-icon.svg"
import { ReactComponent as CancelIcon } from "icons/cancel-icon.svg"
import { ReactComponent as QuestionIcon } from "icons/quiestion-icon.svg"
import { uuidv4 } from "modules/undersupply"
import { filterSearch, getColumnSearchProps, noWrapTitle } from "modules/utils"
import { ButtonActionIcon } from "components/ui/buttonActionIcon/buttonActionIcon"

export const TableSupplierForm: React.FC<TableSupplierFormPropsType> = (
    props
) => {
    const filterList = (arrayValues: IValue[]) => {
        return arrayValues
            ? arrayValues.map((t: IValue) => ({ text: t.value, value: t.id }))
            : [{ text: <Spin size="small" spinning={true}></Spin> }]
    }

    function getColumns() {
        const commonColumns = [
            {
                title: "Заказ",
                width: 240,
                children: [
                    {
                        title: noWrapTitle("Дата"),
                        dataIndex: "orderDate",
                        align: "left",
                        responsive: ["xs"],
                        filteredValue: null,
                    },
                    {
                        title: noWrapTitle("Номер"),
                        dataIndex: "orderNumber",
                        align: "left",
                        responsive: ["xs"],
                        filteredValue: null,
                        ...getColumnSearchProps(
                            "orderNumber",
                            "по номеру заказа"
                        ),
                    },
                    {
                        width: 90,
                        title: noWrapTitle("Магазин"),
                        dataIndex: "store",
                        align: "left",
                        responsive: ["xs"],
                        filters: filterList(props.stores),
                        filteredValue:
                            props.filteredValue && props.filteredValue.store,
                        filterSearch: (input: any, record: any) =>
                            filterSearch(input, record),
                        // ...getColumnSearchProps('store', 'по магазину'),
                    },
                ],
            },
            {
                title: "ТТН",
                dataIndex: "ttnNumber",
                align: "center",
                width: 80,
                filteredValue: null,
                ...getColumnSearchProps("ttnNumber", "по номеру ТТН"),
            },
            {
                title: "Дата поступления",
                width: 180,
                children: [
                    {
                        title: "План",
                        dataIndex: "receiptDatePlan",
                        align: "left",
                        width: 90,
                        filteredValue: null,
                        // responsive: ['xs'],
                    },
                    {
                        title: "Факт",
                        dataIndex: "receiptDateFact",
                        align: "left",
                        width: 90,
                        filteredValue: null,
                        // responsive: ['xs'],
                    },
                ],
            },
            {
                title: "Номенклатура",
                children: [
                    {
                        width: 70,
                        title: "Код",
                        dataIndex: "code",
                        align: "left",
                        responsive: ["xs"],
                        sorter: false,
                        filteredValue: null,

                        ...getColumnSearchProps("code", "по коду"),
                    },
                    {
                        title: noWrapTitle("Наименование"),
                        dataIndex: "name",
                        align: "left",
                        sorter: true,
                        filteredValue: null,
                        sortOrder:
                            props.sortInfo &&
                            props.sortInfo.field === "name" &&
                            props.sortInfo.order,
                        ...getColumnSearchProps("name", "по наименованию"),
                    },
                    {
                        title: noWrapTitle("Производитель"),
                        dataIndex: "producer",
                        align: "left",
                        className: "min-width",
                        filters: filterList(props.availableProducers),
                        filteredValue:
                            props.filteredValue && props.filteredValue.producer,
                        filterSearch: (input: any, record: any) =>
                            filterSearch(input, record),
                    },
                ],
            },
            {
                title: "Остаток",
                children: [
                    {
                        title: noWrapTitle("Кол-во"),
                        dataIndex: "quantity",
                        align: "left",
                        width: 70,
                        responsive: ["xs"],
                        filteredValue: null,
                    },
                    {
                        title: noWrapTitle("Сумма"),
                        dataIndex: "sum",
                        align: "left",
                        responsive: ["xs"],
                        filteredValue: null,
                    },
                ],
            },
        ]

        if (props.actionComposition.length > 0) {
            const columnsProps = getColumnsProps()
            const actionsColumns: ActionsColumnsType[] = []
            actionsColumns.push({
                key: "gre",
                responsive: ["xs"],
                align: "center",
                render: (row) => {
                    const actionElement: JSX.Element[] =
                        props.actionComposition.map((action: string) => {
                            const columnProps = columnsProps[action]
                            return (
                                <Tooltip
                                    title={columnProps.name}
                                    key={uuidv4()}
                                >
                                    <ButtonActionIcon
                                        className={columnProps.className}
                                        icon={columnProps.icon}
                                        onClick={() => {
                                            props.handleActionOnClick(
                                                row,
                                                action
                                            )
                                        }}
                                    />
                                </Tooltip>
                            )
                        })
                    return (
                        <div className="TableSupplierForm__actionBtns">
                            {actionElement}
                        </div>
                    )
                },
            })

            commonColumns.push({
                title: "Действие",
                align: "center",
                filteredValue: null,
                // @ts-ignore
                children: actionsColumns,
                rowSpan: 2,
            })
        }

        return commonColumns
    }

    function getColumnsProps(): {
        [key: string]: {
            name: string
            icon: React.ReactNode
            className: string
        }
    } {
        return {
            accept: {
                name: "Подтвердить",
                icon: <AcceptIcon />,
                className: "action-accept",
            },
            reject: {
                name: "Оспорить",
                icon: <CancelIcon />,
                className: "action-cancel",
            },
            investigation: {
                name: "Выяснение причин",
                icon: <QuestionIcon />,
                className: "action-question",
            },
        }
    }
    const columns = getColumns()

    return (
        <Table
            className="undersupply-table"
            id="undersupply-table"
            // @ts-ignore
            columns={columns}
            dataSource={props.tableContent}
            bordered
            size="small"
            onChange={props.handleChange}
            loading={props.loading}
            pagination={{
                className: "undersupply-table__pagination",
                current: props.currentPage,
                position: ["bottomLeft"],
                responsive: true,
                showSizeChanger: true,
                hideOnSinglePage: true,
                total: props.totalPages,
                pageSize: props.pageSize,
                onShowSizeChange: (current, size) => props.setPageSize(size),
            }}
            scroll={{ x: "max-content", y: props.scroll }}
            // rowClassName={(record, index) =>
            //     index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
            // }
        />
    )
}
