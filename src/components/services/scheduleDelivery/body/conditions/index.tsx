import "../styles.css"
import "./stylesConditions.css"
import { Button, Space, Spin, Table, Tag } from "antd"
import {
    IValue,
    ITableScheduleConditionsFormProps,
    IScheduleDeliveryDays,
} from "types"
import { filterList, filterSearch } from "modules/utils"
import { RightOutlined, LeftOutlined } from "@ant-design/icons"
import { IScheduleTableConditionsContent } from "api/scheduleDelivery/types"

export const TableScheduleConditions: React.FC<
    ITableScheduleConditionsFormProps
> = (props) => {
    function getColumns() {
        const commonColumns = []
        if (!props.isPreview) {
            commonColumns.push(
                {
                    title: "Период действия",
                    dataIndex: "dateFromTo",
                    className: "min-width",
                    align: "left",
                    fixed: "left",
                },
                {
                    title: "Формат магазина",
                    dataIndex: "arrFormats",
                    className: "min-width",
                    hidden: props.collapsed,
                    align: "left",
                    fixed: "left",
                    render: (
                        arrFormats: string[],
                        record: IScheduleTableConditionsContent
                    ) => {
                        return (
                            <Space direction="vertical" size={1}>
                                {arrFormats.map((i: string) => i)}
                            </Space>
                        )
                    },
                    filteredValue:
                        props.tableConditionsFiltersValue &&
                        props.tableConditionsFiltersValue.format,
                    filters: filterList(
                        props.tableConditionsFilters.format,
                        props.loading
                    ),
                    filterSearch: (input: any, record: any) =>
                        filterSearch(input, record),
                    // onFilter: (value: string, record: IScheduleTableConditionsContent) =>
                    //   record.arrFormats.indexOf(value) !== -1,
                },
                {
                    title: "Регион",
                    dataIndex: "arrRegions",
                    className: "min-width",
                    hidden: props.collapsed,
                    align: "left",
                    fixed: "left",
                    // width: 100,
                    render: (arrRegions: string[]) => {
                        return (
                            <Space direction="vertical" size={1}>
                                {arrRegions.map((i: string) => i)}
                            </Space>
                        )
                    },
                    filteredValue:
                        props.tableConditionsFiltersValue &&
                        props.tableConditionsFiltersValue.region,
                    filters: filterList(
                        props.tableConditionsFilters.region,
                        props.loading
                    ),
                    filterSearch: (input: any, record: any) =>
                        filterSearch(input, record),
                    // onFilter: (value: string, record: IScheduleTableConditionsContent) =>
                    //   record.arrRegions.indexOf(value) !== -1,
                },
                {
                    title: "Город",
                    dataIndex: "arrCities",
                    className: "min-width",
                    align: "left",
                    hidden: props.collapsed,
                    fixed: "left",
                    // width: 100,
                    render: (arrCities: string[]) => {
                        return (
                            <Space direction="vertical" size={1}>
                                {arrCities.map((i: string) => i)}
                            </Space>
                        )
                    },
                    filters: filterList(
                        props.tableConditionsFilters.city,
                        props.loading
                    ),
                    filteredValue:
                        props.tableConditionsFiltersValue &&
                        props.tableConditionsFiltersValue.city,
                    filterSearch: (input: any, record: any) =>
                        filterSearch(input, record),
                    // onFilter: (value: string, record: IScheduleTableConditionsContent) =>
                    //   record.arrCities.indexOf(value) !== -1,
                },
                {
                    title: (
                        <Space size={1}>
                            Магазин
                            <Button
                                type="link"
                                className="collapsed-column ant-table-filter-trigger"
                                onClick={props.collapsedClick}
                                title={
                                    props.collapsed ? "Развернуть" : "Свернуть"
                                }
                            >
                                {props.collapsed ? (
                                    <RightOutlined rev={undefined} />
                                ) : (
                                    <LeftOutlined rev={undefined} />
                                )}
                            </Button>
                        </Space>
                    ),
                    dataIndex: "arrStores",
                    className: "min-width",
                    align: "left",
                    // hidden: props.collapsed,
                    fixed: "left",
                    // width: 350,
                    render: (arrStores: string[]) => {
                        return (
                            <Space direction="vertical" size={1}>
                                {arrStores.map((i: string) => i)}
                            </Space>
                        )
                    },
                    filters: filterList(
                        props.tableConditionsFilters.store,
                        props.loading
                    ),
                    filteredValue:
                        props.tableConditionsFiltersValue &&
                        props.tableConditionsFiltersValue.store,
                    filterSearch: (input: any, record: any) =>
                        filterSearch(input, record),
                    onFilter: (
                        value: string,
                        record: IScheduleTableConditionsContent
                    ) => record.arrStores.indexOf(value) !== -1,
                }
            )
        }
        commonColumns.push(
            {
                title: "Товарная группа",
                dataIndex: "waresGroups",
                className: "min-width",
                align: "left",
                width: 200,
                render: (waresGroups: IValue[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {waresGroups.map((i: IValue) => (
                                <Tag className="waresroup-tag" key={i.id}>
                                    {i.value}
                                </Tag>
                            ))}
                        </Space>
                    )
                },
                filters: filterList(
                    props.tableConditionsFilters.waresGroup,
                    props.loading
                ),
                filteredValue:
                    props.tableConditionsFiltersValue &&
                    props.tableConditionsFiltersValue.waresGroup,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.valueWaresGroups.indexOf(value) !== -1,
            },
            {
                title: <span>&deg;Т режим</span>,
                dataIndex: "tempMode",
                className: "min-width",
                align: "left",
                width: 90,
                render: (tempMode: IValue[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {tempMode.map((i: IValue) => i.value)}
                        </Space>
                    )
                },
            },
            {
                title: "Производитель",
                dataIndex: "producers",
                className: "min-width",
                align: "left",
                width: 160,
                render: (producers: IValue[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {producers.map((i: IValue) => i.value)}
                        </Space>
                    )
                },
                filters: filterList(
                    props.tableConditionsFilters.producer,
                    props.loading
                ),
                filteredValue:
                    props.tableConditionsFiltersValue &&
                    props.tableConditionsFiltersValue.producer,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.valueProducers.indexOf(value) !== -1,
            },
            {
                title: "Способ отправки",
                dataIndex: "sendingValue",
                className: "min-width",
                align: "left",
                sorter: (
                    a: IScheduleTableConditionsContent,
                    b: IScheduleTableConditionsContent
                ) => a.sendingValue.localeCompare(b.sendingValue),
                filters: filterList(
                    props.tableConditionsFilters.sending,
                    props.loading
                ),
                filteredValue:
                    props.tableConditionsFiltersValue &&
                    props.tableConditionsFiltersValue.sending,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.sendingValue === value,
            },
            {
                title: "Периодичность поставки",
                dataIndex: "periodicityString",
                className: "min-width",
                align: "left",
                width: 140,
            },
            {
                title: (
                    <span>
                        Дни поставки --{">"} <br /> Дней до заказа{" "}
                    </span>
                ),
                dataIndex: "deliveryDays",
                className: "min-width",
                align: "left",
                width: 130,
                render: (deliveryDays: IScheduleDeliveryDays[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {deliveryDays.map((i: IScheduleDeliveryDays) => (
                                <span key={i.day + i.orderDays}>
                                    {i.day} - {i.orderDays}
                                </span>
                            ))}
                        </Space>
                    )
                },
            },
            {
                title: "Время заказа, до",
                dataIndex: "timeOrder",
                className: "min-width",
                align: "left",
                width: 100,
            },
            {
                title: (
                    <span style={{ whiteSpace: "nowrap" }}>
                        Выходные дни <br /> для заказа
                    </span>
                ),
                dataIndex: "weekendsOrder",
                className: "min-width",
                align: "left",
                width: 120,
            },

            ...props.columnsAdd
        )

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            id={props.id}
            loading={props.loading}
            //@ts-ignore
            columns={columns.filter((i: any) => !i.hidden)}
            dataSource={props.tableContent}
            bordered
            size={"small"}
            pagination={{
                position: ["bottomRight"],
                responsive: true,
                hideOnSinglePage: true,
                defaultPageSize: 10,
            }}
            scroll={{ x: "max-content", y: props.scroll }}
            rowClassName={(record, index) =>
                record.rowClass +
                (record.isTemporarySchedule ? " temporarySchedule" : "") +
                (index % 2 === 0 ? " table-row-light" : " table-row-dark")
            }
            onChange={props.onTableChange}
        />
    )
}
