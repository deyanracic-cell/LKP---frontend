import { FC } from "react"
import { Button, DatePicker, Space, Table } from "antd"
import { Dayjs } from "dayjs"
import locale from "antd/es/date-picker/locale/ru_RU"
import { getColumnSearchProps } from "modules/utils"
import { DateFormat, IFilterParamsForApplications } from "types"
import { IApplications } from "api/priceChange/types"
import "./style.css"

interface IApplicationsComponentProps {
    isLoading: boolean
    applications: IApplications[]
    clickOnRowInTable: (record: IApplications) => void
    expandedRowKeys: string[]
    expandRowInTable: (expanded: boolean, key: string) => void
    editApplicationId: string
    confirmSearch: (value: string, field: string) => void
    datePickerOnChangeHandler: (date: Dayjs | null) => void
    filterParams: IFilterParamsForApplications
}

export const ApplicationsComponent: FC<IApplicationsComponentProps> = ({
    isLoading,
    applications,
    clickOnRowInTable,
    expandedRowKeys,
    expandRowInTable,
    editApplicationId,
    confirmSearch,
    datePickerOnChangeHandler,
    filterParams,
}) => {
    const columns = [
        {
            title: (
                <p className="ApplicationsComponent__headerTitle">
                    Заявки на изменение цен
                </p>
            ),
            width: 500,
            dataIndex: "name",
            key: "name",
            align: "left",
            sortOrder: "ascend",
            sorter: (a: IApplications, b: IApplications) =>
                (a.sortStatus ? a.sortStatus : 0) -
                (b.sortStatus ? b.sortStatus : 0),
            render: (name: string, record: IApplications) => {
                return (
                    <Button
                        type="link"
                        size="small"
                        className="ApplicationsComponent__btnName"
                        onClick={(event) => {
                            event.stopPropagation()
                            clickOnRowInTable(record)
                        }}
                    >
                        <p
                            className={`ApplicationsComponent__cellText ${record.error ? "ApplicationsComponent__cellText_danger" : ""}`}
                        >
                            {name}
                        </p>
                    </Button>
                )
            },
            ...getColumnSearchProps(
                "name",
                "по заявке",
                confirmSearch,
                undefined,
                undefined,
                !!filterParams.name
            ),
        },
        {
            title: <p className="ApplicationsComponent__headerTitle">Номер</p>,
            dataIndex: "number",
            key: "number",
            align: "left",
            ...getColumnSearchProps(
                "number",
                "по номеру",
                confirmSearch,
                undefined,
                undefined,
                !!filterParams.number
            ),
            render: (number: string) => {
                return (
                    <p className="ApplicationsComponent__cellText">{number}</p>
                )
            },
        },
        {
            title: (
                <Space>
                    <p className="ApplicationsComponent__headerTitle">
                        Дата применения цены
                    </p>
                    <DatePicker
                        format={DateFormat.toStringDDDot}
                        size="small"
                        locale={locale}
                        allowClear
                        onChange={datePickerOnChangeHandler}
                    />
                </Space>
            ),
            dataIndex: "date",
            key: "date",
            align: "left",
            render: (date: string) => {
                return <p className="ApplicationsComponent__cellText">{date}</p>
            },
        },
    ]

    return (
        <Table
            id="applications-table"
            className="ApplicationsComponent"
            loading={isLoading}
            // @ts-ignore
            columns={columns}
            dataSource={applications}
            size="small"
            pagination={false}
            sticky
            expandable={{
                expandedRowKeys,
                expandRowByClick: true,
                onExpand: (expanded: boolean, record: IApplications) => {
                    expandRowInTable(expanded, record.key)
                },
            }}
            rowClassName={(record) =>
                (record.focus ? "scroll-to-row" : "") +
                (editApplicationId && record.applicationId === editApplicationId
                    ? " ant-table-row-selected ApplicationsComponent__row ApplicationsComponent__row_selected"
                    : "ApplicationsComponent__row")
            }
            onRow={(record) => {
                return {
                    onDoubleClick: () => clickOnRowInTable(record),
                }
            }}
        />
    )
}
