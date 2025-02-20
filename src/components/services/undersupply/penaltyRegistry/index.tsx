/* eslint-disable */

import React from "react"
import "./styles.css"
import { Button, Form, Popconfirm, Select, Table, Tooltip } from "antd"
import { PenaltyRegistryFormPropsType, IEditableCellProps } from "types"
import {
    filterList,
    filterSearch,
    getColumnSearchProps,
    noWrapTitle,
} from "modules/utils"
import { PenaltyRegistryResponse } from "api/undersupply/types"
const { Option } = Select

export const PenaltyRegistryForm: React.FC<PenaltyRegistryFormPropsType> = (
    props
) => {
    const EditableCell: React.FC<IEditableCellProps> = ({
        editing,
        dataIndex,
        title,
        inputType,
        record,
        index,
        children,
        ...restProps
    }) => {
        return (
            <td {...restProps}>
                {editing ? (
                    <Form.Item name={record.key} noStyle={true}>
                        <Select
                            className="select-solution"
                            size="small"
                            allowClear={true}
                            placeholder="Решение"
                            onClear={() => {
                                props.supplierSolutionOnClear(record)
                            }}
                            onChange={(value) => {
                                props.supplierSolutionOnChangeHandler(
                                    // @ts-ignore
                                    value,
                                    record
                                )
                            }}
                        >
                            {props.paymentOptions?.map((option) => (
                                <Option key={option.id} value={option.id}>
                                    {option.value}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                ) : (
                    children
                )}
            </td>
        )
    }

    const columns = [
        {
            title: "Период",
            dataIndex: "date",
            align: "left",
            width: 100,
            ellipsis: true,
            // responsive: ["sm"],
            ...getColumnSearchProps("date", "по периоду"),
        },
        {
            title: noWrapTitle("Производитель"),
            dataIndex: "producer",
            align: "right",
            width: 170,
            ellipsis: true,

            // responsive: ["sm"],
            render: (producer: string) => (
                <Tooltip title={producer}>{noWrapTitle(producer)}</Tooltip>
            ),
            ...getColumnSearchProps("producer", "по производителю"),
        },
        {
            title: "Сегмент",
            dataIndex: "segment",
            align: "left",
            // responsive: ["sm"],
            width: 300,
            ellipsis: true,
            render: (segment: string) => (
                <Tooltip title={segment}>{noWrapTitle(segment)}</Tooltip>
            ),
            ...getColumnSearchProps("segment", "по сегменту"),
        },
        {
            title: noWrapTitle("УС, %"),
            dataIndex: "serviceLevel",
            align: "right",
            width: 80,
            // responsive: ["sm"],
            sorter: (a: PenaltyRegistryResponse, b: PenaltyRegistryResponse) =>
                a.serviceLevel - b.serviceLevel,
        },
        {
            title: noWrapTitle("Формат"),
            dataIndex: "format",
            align: "right",
            width: 110,
            ellipsis: true,
            render: (format: string) => (
                <Tooltip title={format}>{noWrapTitle(format)}</Tooltip>
            ),
            ...getColumnSearchProps("format", "по формату"),
        },
        {
            title: noWrapTitle("Промо"),
            dataIndex: "promoValue",
            align: "right",
            width: 87,
            filters: filterList(["да", "нет"]),
            filterSearch: (input: any, record: any) =>
                filterSearch(input, record),
            onFilter: (value: string, record: PenaltyRegistryResponse) =>
                record.promoValue === value,
        },
        {
            title: "Недопоставка",
            children: [
                {
                    title: "Количество",
                    dataIndex: "quantity",
                    align: "right",
                    // responsive: ["xs"],
                    width: 90,
                    ellipsis: true,
                    sorter: (
                        a: PenaltyRegistryResponse,
                        b: PenaltyRegistryResponse
                    ) => a.quantity - b.quantity,
                },
                {
                    title: "Сумма",
                    dataIndex: "sum",
                    align: "right",
                    // responsive: ["xs"],
                    width: 100,
                    ellipsis: true,
                    sorter: (
                        a: PenaltyRegistryResponse,
                        b: PenaltyRegistryResponse
                    ) => a.sum - b.sum,
                },
            ],
        },
        {
            title: "Штраф",
            children: [
                {
                    title: "Процент",
                    dataIndex: "penaltyPercentage",
                    align: "right",
                    // responsive: ["xs"],
                    width: 100,
                    ellipsis: true,
                    sorter: (
                        a: PenaltyRegistryResponse,
                        b: PenaltyRegistryResponse
                    ) => a.penaltyPercentage - b.penaltyPercentage,
                },
                {
                    title: "Сумма",
                    dataIndex: "penaltySum",
                    align: "right",
                    ellipsis: true,
                    // responsive: ["xs"],
                    width: 100,
                    sorter: (
                        a: PenaltyRegistryResponse,
                        b: PenaltyRegistryResponse
                    ) => a.penaltySum - b.penaltySum,
                },
            ],
        },
        {
            title: noWrapTitle('Решение ООО "ДВ НЕВАДА"'),
            children: [
                {
                    title: "Статус",
                    dataIndex: "managerSolution",
                    width: 100,
                    ellipsis: true,
                    className: "penaltyRegistry__status-text",
                    align: "left",
                    // responsive: ["sm"],
                    render: (managerSolution: string) => {
                        return noWrapTitle(managerSolution)
                    },
                    filters: filterList(
                        props.managerSolutionsFilter,
                        props.loading
                    ),
                    filterSearch: (input: any, record: any) =>
                        filterSearch(input, record),
                    onFilter: (
                        value: string,
                        record: PenaltyRegistryResponse
                    ) => record.managerSolution === value,
                },
                {
                    title: noWrapTitle("К оплате"),
                    dataIndex: "amountToPay",
                    align: "right",
                    // responsive: ["xs"],
                    width: 100,
                    render: (
                        amountToPay: number,
                        record: PenaltyRegistryResponse
                    ) => {
                        return record.attachments ? (
                            <Button
                                size="small"
                                type="link"
                                className=""
                                onClick={() =>
                                    props.downloadFileClick(
                                        record.segmentId,
                                        record.date
                                    )
                                }
                                title={
                                    "Соxранить основания для выставления счёта"
                                }
                            >
                                {amountToPay}
                            </Button>
                        ) : (
                            amountToPay
                        )
                    },
                    sorter: (
                        a: PenaltyRegistryResponse,
                        b: PenaltyRegistryResponse
                    ) => a.amountToPay - b.amountToPay,
                },
                {
                    title: "Комментарий",
                    dataIndex: "comment",
                    align: "left",
                    // responsive: ["xs"],
                    width: 100,
                    ...getColumnSearchProps("comment", "по комментарию"),
                },
            ],
        },
        {
            title: noWrapTitle("Решение поставщика"),
            children: [
                {
                    width: 100,
                    title: "Статус",
                    dataIndex: "supplierSolution",
                    align: "left",
                    editable: true,
                    // responsive: ["sm"],
                    render: (supplierSolution: string) => supplierSolution,
                    onCell: (record: PenaltyRegistryResponse) => ({
                        record,
                        inputType: "text",
                        // dataIndex: col.dataIndex,
                        // title: col.title,
                        editing: props.isEditing(record),
                    }),
                },
                {
                    width: 100,
                    title: "Действие",
                    dataIndex: "action",
                    align: "left",
                    //render: () => <a>Оформить</a>,
                    render: (_: any, record: PenaltyRegistryResponse) =>
                        getSupplierAction(record),
                },
            ],
        },
    ]

    function getSupplierAction(record: PenaltyRegistryResponse) {
        if (
            record.isAvailable &&
            record.supplierSolution !== undefined &&
            record.supplierSolution !== ""
        )
            return (
                <Popconfirm
                    title="Вы уверены?"
                    okText="Да"
                    cancelText="Отмена"
                    onConfirm={(e) => props.onConfirmHandler(e, record)}
                >
                    <Button type="link">Оформить</Button>
                </Popconfirm>
            )
    }

    return (
        <Form form={props.form} component={false}>
            <Table
                sticky
                className="penalty-table"
                id="penalty-table"
                loading={props.loading}
                components={{
                    body: {
                        cell: EditableCell,
                    },
                }}
                // @ts-ignore
                columns={columns}
                dataSource={props.tableContent}
                size="small"
                scroll={{ x: "100%", y: 540 }}
                pagination={{
                    className: "penalty-table__pagination",
                    position: ["bottomLeft"],
                    responsive: true,
                    hideOnSinglePage: true,
                    onShowSizeChange: (current, size) =>
                        props.setPageSize(size),
                    pageSize: props.pageSize,
                    // defaultPageSize: props.pageSize
                }}
                // rowClassName={(record, index) => {
                //   let className = index % 2 === 0 ? "table-row-light" : "table-row-dark"
                //   if (record.promoValue === 'да') {
                //       className += ' penaltyRegistry__row-promo'
                //   }
                //   return className
                //   }
                // }
            />
        </Form>
    )
}
