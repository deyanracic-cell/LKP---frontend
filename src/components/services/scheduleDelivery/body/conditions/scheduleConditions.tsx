import 'antd/dist/antd.css'
import '../styles.css'
import './stylesConditions.css'
import { Button, Pagination, Space, Spin, Table, Tag, Tooltip } from 'antd'
import {
    IValue,
    IScheduleTableConditionsContent,
    ITableScheduleConditionsFormProps,
    IScheduleDeliveryDays,
} from 'types'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'
import { Fragment } from 'react'
import { EditOutlined } from '@ant-design/icons'
import { COLOR_GREEN_BUTTON } from 'const/constants'
import { ReactComponent as CanselIcon } from 'icons/cancel.svg'
import { filterSearch } from 'modules/utils'

export const TableScheduleConditions: React.FC<
    ITableScheduleConditionsFormProps
> = (props) => {
    const filterList = (arrayValues: string[] | null) => {
        return !props.loading && arrayValues
            ? arrayValues.map((t: string) => ({ text: t, value: t }))
            : [{ text: <Spin size="small" spinning={true}></Spin> }]
    }
    function getColumns() {
        const commonColumns = [
            {
                title: 'Период действия',
                dataIndex: 'dateFromTo',
                className: 'min-width',
                key: 'dateFromTo',
                align: 'left',
                fixed: 'left',
            },
            {
                title: 'Формат магазина',
                dataIndex: 'arrFormats',
                className: 'min-width',
                key: 'arrFormats',
                align: 'left',
                fixed: 'left',
                // width: 100,
                render: (
                    arrFormats: string[],
                    record: IScheduleTableConditionsContent
                ) => {
                    return <Space direction='vertical' size={1}>
                            {arrFormats.map((i: string) => i)}
                        </Space>
                },
                filteredValue: props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.format,
                filters: filterList(props.tableConditionsFilters.format),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.arrFormats.indexOf(value) !== -1,
            },
            {
                title: 'Регион',
                dataIndex: 'arrRegions',
                key: 'arrRegions',
                className: 'min-width',
                align: 'left',
                fixed: 'left',
                // width: 100,
                render: (arrRegions: string[]) => {
                    return <Space direction='vertical' size={1}>
                            {arrRegions.map((i: string) => i)}
                        </Space>
                },
                filteredValue: props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.region,
                filters: filterList(props.tableConditionsFilters.region),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.arrRegions.indexOf(value) !== -1,
            },
            {
                title: 'Город',
                dataIndex: 'arrCities',
                className: 'min-width',
                key: 'arrCities',
                align: 'left',
                fixed: 'left',
                // width: 100,
                render: (arrCities: string[]) => {
                    return <Space direction='vertical' size={1}>
                            {arrCities.map((i: string) => i)}
                        </Space>
                },
                filters: filterList(props.tableConditionsFilters.city),
                filteredValue: props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.city,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.arrCities.indexOf(value) !== -1,
            },
            {
                title: 'Магазин',
                dataIndex: 'arrStores',
                key: 'arrStores',
                className: 'min-width',
                align: 'left',
                fixed: 'left',
                // width: 350,
                render: (arrStores: string[]) => {
                    return <Space direction='vertical' size={1}>
                            {arrStores.map((i: string) => i)}
                        </Space>
                },
                filters: filterList(props.tableConditionsFilters.store),
                filteredValue: props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.store,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.arrStores.indexOf(value) !== -1,
            },
            {
                title: 'Товарная группа',
                dataIndex: 'waresGroups',
                key: 'waresGroups',
                className: 'min-width',
                align: 'left',
                width: 200,
                render: (waresGroups: IValue[]) => {
                    return <Space direction='vertical' size={1}>
                            {waresGroups.map((i: IValue) => (
                                    <Tag className="waresroup-tag" key={i.id}>
                                        {i.value}
                                    </Tag>
                            ))}
                        </Space>
                },
                filters: filterList(props.tableConditionsFilters.waresGroup),
                filteredValue: props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.waresGroup,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.valueWaresGroups.indexOf(value) !== -1,
            },
            {
                title: <span>&deg;Т режим</span>,
                dataIndex: 'tempMode',
                key: 'tempMode',
                className: 'min-width',
                align: 'left',
                width: 100,
                render: (tempMode: IValue[]) => {
                    return <Space direction='vertical' size={1}>
                            {tempMode.map((i: IValue) => i.value)}
                        </Space>
                },
            },
            {
                title: 'Производитель',
                dataIndex: 'producers',
                key: 'producers',
                className: 'min-width',
                align: 'left',
                width: 160,
                render: (producers: IValue[]) => {
                    return <Space direction='vertical' size={1}>
                            {producers.map((i: IValue) => i.value)}
                        </Space>
                },
                filters: filterList(props.tableConditionsFilters.producer),
                filteredValue: props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.producer,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.valueProducers.indexOf(value) !== -1,
            },
            {
                title: 'Способ отправки',
                dataIndex: 'sendingValue',
                key: 'sendingValue',
                className: 'min-width',
                align: 'left',
                sorter: (a: IScheduleTableConditionsContent, b: IScheduleTableConditionsContent) => a.sendingValue.localeCompare(b.sendingValue),
                filters: filterList(props.tableConditionsFilters.sending),
                filteredValue: props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.sending,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IScheduleTableConditionsContent
                ) => record.sendingValue === value,
            },
            {
                title: 'Периодичность поставки',
                dataIndex: 'periodicityString',
                key: 'periodicityString',
                className: 'min-width',
                align: 'left',
                width: 140,
            },
            {
                title: (
                    <span>
                        Дни поставки --{'>'} <br /> Дней до заказа{' '}
                    </span>
                ),
                dataIndex: 'deliveryDays',
                key: 'deliveryDays',
                className: 'min-width',
                align: 'left',
                width: 130,
                render: (deliveryDays: IScheduleDeliveryDays[]) => {
                    return <Space direction='vertical' size={1}>
                            {deliveryDays.map((i: IScheduleDeliveryDays) => (<span key={i.day+i.orderDays}>{i.day} - {i.orderDays}</span>)
                            )}
                        </Space>
                },
            },
            {
                title: 'Время заказа, до',
                dataIndex: 'timeOrder',
                key: 'timeOrder',
                className: 'min-width',
                align: 'left',
                width: 100,
            },
            {
                title: (
                    <span style={{ whiteSpace: 'nowrap' }}>
                        Выходные дни <br /> для заказа
                    </span>
                ),
                dataIndex: 'weekendsOrder',
                key: 'weekendsOrder',
                align: 'left',
                width: 120,
            },
            {
                title: '',
                dataIndex: 'key',
                key: 'key',
                align: 'left',
                fixed: 'right',
                // width: 200,
                render: (
                    text: string,
                    record: IScheduleTableConditionsContent
                ) => {
                    return (
                        <Fragment>
                            <Space>
                                <Tooltip
                                    title="Редактировать условия поставки"
                                    key={'edit'}
                                >
                                    <Button
                                        className="button-action"
                                        icon={<EditOutlined />}
                                        style={{
                                            backgroundColor: COLOR_GREEN_BUTTON,
                                            color: 'white',
                                        }}
                                        // ghost={true}
                                        shape="circle"
                                        onClick={() => {
                                            props.editScheduleDelivery(record)
                                        }}
                                    />
                                </Tooltip>
                                <Tooltip
                                    title="Отключить график поставки"
                                    key={'cancel'}
                                >
                                    <Button
                                        className="button-action"
                                        icon={<CanselIcon />}
                                        style={{
                                            backgroundColor: '#828282',
                                            color: 'white',
                                        }}
                                        // ghost={true}
                                        shape="circle"
                                        onClick={() => {
                                            props.cancelScheduleDelivery(record)
                                        }}
                                    />
                                </Tooltip>
                            </Space>
                        </Fragment>
                    )
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                id="schedule-conditions-table"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.tableContent}
                bordered
                size={'small'}
                pagination={{
                    position: ['bottomRight'],
                    responsive: true,
                    hideOnSinglePage: true,
                    defaultPageSize: 10,
                }}
                scroll={{ x: 'max-content', y: props.scroll }}
                rowClassName={(record, index) =>
                    record.rowClass +
                    (index % 2 === 0 ? ' table-row-light' : ' table-row-dark')
                }
                sticky={true}
                onChange={props.onTableChange}
            />
        </ConfigProvider>
    )
}
