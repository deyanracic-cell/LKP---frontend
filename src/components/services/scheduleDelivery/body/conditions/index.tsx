import { FC } from 'react';

import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Button, Space, Table } from 'antd';
import { ColumnFilterItem, ColumnType } from 'antd/es/table/interface';
import { IScheduleTableConditionsContent } from 'api/scheduleDelivery/types';
import { filterList, filterSearch } from 'modules/utils';
import { IScheduleDeliveryDays, ITableScheduleConditionsFormProps, IValue } from 'types';

import '../styles.css';
import './stylesConditions.css';

export const TableScheduleConditions: FC<ITableScheduleConditionsFormProps> = (props) => {
    function getColumns() {
        const commonColumns = [];
        if (!props.isPreview) {
            commonColumns.push(
                {
                    title: <p className="scheduleDelivery__headerTitle">Период действия</p>,
                    dataIndex: 'dateFromTo',
                    className: 'min-width',
                    align: 'left',
                    fixed: 'left',
                    width: 156,
                    render: (dateFromTo: string) => (
                        <p className="scheduleDelivery__cellText">{dateFromTo}</p>
                    ),
                },
                {
                    title: <p className="scheduleDelivery__headerTitle">Формат магазина</p>,
                    dataIndex: 'arrFormats',
                    className: 'min-width',
                    width: 120,
                    hidden: props.collapsed,
                    align: 'left',
                    fixed: 'left',
                    render: (arrFormats: string[]) => {
                        return (
                            <Space direction="vertical" size={1}>
                                {arrFormats.map((i: string) => (
                                    <p className="scheduleDelivery__cellText">{i}</p>
                                ))}
                            </Space>
                        );
                    },
                    filteredValue:
                        props.tableConditionsFiltersValue &&
                        props.tableConditionsFiltersValue.format,
                    filters: filterList(props.tableConditionsFilters.format, props.loading),
                    filterSearch: (input: string, record: ColumnFilterItem) =>
                        filterSearch(input, record),
                },
                {
                    title: <p className="scheduleDelivery__headerTitle">Регион</p>,
                    dataIndex: 'arrRegions',
                    className: 'min-width',
                    hidden: props.collapsed,
                    align: 'left',
                    fixed: 'left',
                    render: (arrRegions: string[]) => {
                        return (
                            <Space direction="vertical" size={1}>
                                {arrRegions.map((i: string) => (
                                    <p className="scheduleDelivery__cellText">{i}</p>
                                ))}
                            </Space>
                        );
                    },
                    filteredValue:
                        props.tableConditionsFiltersValue &&
                        props.tableConditionsFiltersValue.region,
                    filters: filterList(props.tableConditionsFilters.region, props.loading),
                    filterSearch: (input: string, record: ColumnFilterItem) =>
                        filterSearch(input, record),
                },
                {
                    title: <p className="scheduleDelivery__headerTitle">Город</p>,
                    dataIndex: 'arrCities',
                    className: 'min-width',
                    align: 'left',
                    hidden: props.collapsed,
                    fixed: 'left',
                    render: (arrCities: string[]) => {
                        return (
                            <Space direction="vertical" size={1}>
                                {arrCities.map((i: string) => (
                                    <p className="scheduleDelivery__cellText">{i}</p>
                                ))}
                            </Space>
                        );
                    },
                    filters: filterList(props.tableConditionsFilters.city, props.loading),
                    filteredValue:
                        props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.city,
                    filterSearch: (input: string, record: ColumnFilterItem) =>
                        filterSearch(input, record),
                },
                {
                    title: (
                        <Space size={1}>
                            <p className="scheduleDelivery__headerTitle">Магазин</p>
                            <Button
                                type="link"
                                className="collapsed-column ant-table-filter-trigger"
                                onClick={props.collapsedClick}
                                title={props.collapsed ? 'Развернуть' : 'Свернуть'}
                            >
                                {props.collapsed ? (
                                    <RightOutlined rev={undefined} />
                                ) : (
                                    <LeftOutlined rev={undefined} />
                                )}
                            </Button>
                        </Space>
                    ),
                    dataIndex: 'arrStores',
                    className: 'min-width',
                    align: 'left',
                    fixed: 'left',
                    width: 125,
                    render: (arrStores: string[]) => {
                        return (
                            <Space direction="vertical" size={1}>
                                {arrStores.map((i: string) => (
                                    <p className="scheduleDelivery__cellText">{i}</p>
                                ))}
                            </Space>
                        );
                    },
                    filters: filterList(props.tableConditionsFilters.store, props.loading),
                    filteredValue:
                        props.tableConditionsFiltersValue &&
                        props.tableConditionsFiltersValue.store,
                    filterSearch: (input: string, record: ColumnFilterItem) =>
                        filterSearch(input, record),
                    onFilter: (value: string, record: IScheduleTableConditionsContent) =>
                        record.arrStores.indexOf(value) !== -1,
                },
            );
        }
        commonColumns.push(
            {
                title: <p className="scheduleDelivery__headerTitle">Товарная группа</p>,
                dataIndex: 'waresGroups',
                className: 'min-width',
                align: 'left',
                width: 161,
                render: (waresGroups: IValue[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {waresGroups.map((i: IValue) => (
                                <p className="scheduleDelivery__cellText" key={i.id}>
                                    {i.value}
                                </p>
                            ))}
                        </Space>
                    );
                },
                filters: filterList(props.tableConditionsFilters.waresGroup, props.loading),
                filteredValue:
                    props.tableConditionsFiltersValue &&
                    props.tableConditionsFiltersValue.waresGroup,
                filterSearch: (input: string, record: ColumnFilterItem) =>
                    filterSearch(input, record),
                onFilter: (value: string, record: IScheduleTableConditionsContent) =>
                    record.valueWaresGroups.indexOf(value) !== -1,
            },
            {
                title: <p className="scheduleDelivery__headerTitle">&deg;Т режим</p>,
                dataIndex: 'tempMode',
                className: 'min-width',
                align: 'left',
                width: 88,
                render: (tempMode: IValue[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {tempMode.map((i: IValue) => (
                                <p className="scheduleDelivery__cellText" key={i.id}>
                                    {i.value}
                                </p>
                            ))}
                        </Space>
                    );
                },
            },
            {
                title: <p className="scheduleDelivery__headerTitle">Производитель</p>,
                dataIndex: 'producers',
                className: 'min-width',
                align: 'left',
                width: 150,
                render: (producers: IValue[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {producers.map((i: IValue) => (
                                <p className="scheduleDelivery__cellText" key={i.id}>
                                    {i.value}
                                </p>
                            ))}
                        </Space>
                    );
                },
                filters: filterList(props.tableConditionsFilters.producer, props.loading),
                filteredValue:
                    props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.producer,
                filterSearch: (input: string, record: ColumnFilterItem) =>
                    filterSearch(input, record),
                onFilter: (value: string, record: IScheduleTableConditionsContent) =>
                    record.valueProducers.indexOf(value) !== -1,
            },
            {
                title: <p className="scheduleDelivery__headerTitle">Способ отправки</p>,
                width: 194,
                dataIndex: 'sendingValue',
                className: 'min-width',
                align: 'left',
                sorter: (a: IScheduleTableConditionsContent, b: IScheduleTableConditionsContent) =>
                    a.sendingValue.localeCompare(b.sendingValue),
                filters: filterList(props.tableConditionsFilters.sending, props.loading),
                filteredValue:
                    props.tableConditionsFiltersValue && props.tableConditionsFiltersValue.sending,
                filterSearch: (input: string, record: ColumnFilterItem) =>
                    filterSearch(input, record),
                onFilter: (value: string, record: IScheduleTableConditionsContent) =>
                    record.sendingValue === value,
                render: (sendingValue: string) => (
                    <p className="scheduleDelivery__cellText">{sendingValue}</p>
                ),
            },
            {
                title: <p className="scheduleDelivery__headerTitle">Периодичность поставки</p>,
                dataIndex: 'periodicityString',
                className: 'min-width',
                align: 'left',
                width: 133,
                render: (periodicityString: string) => (
                    <p className="scheduleDelivery__cellText">{periodicityString}</p>
                ),
            },
            {
                title: (
                    <p className="scheduleDelivery__headerTitle">Дни заказа - дней до поставки</p>
                ),
                dataIndex: 'productOrderDays',
                className: 'min-width',
                align: 'left',
                width: 128,
                render: (productOrderDays: IScheduleDeliveryDays[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {productOrderDays?.map((i: IScheduleDeliveryDays) => (
                                <p className="scheduleDelivery__cellText" key={i.day + i.orderDays}>
                                    {i.day} - {i.orderDays}
                                </p>
                            ))}
                        </Space>
                    );
                },
            },
            {
                title: (
                    <p className="scheduleDelivery__headerTitle">Дни поставки - дней до поставки</p>
                ),
                dataIndex: 'deliveryDays',
                className: 'min-width',
                align: 'left',
                width: 128,
                render: (deliveryDays: IScheduleDeliveryDays[]) => {
                    return (
                        <Space direction="vertical" size={1}>
                            {deliveryDays.map((i: IScheduleDeliveryDays) => (
                                <p className="scheduleDelivery__cellText" key={i.day + i.orderDays}>
                                    {i.day} - {i.orderDays}
                                </p>
                            ))}
                        </Space>
                    );
                },
            },
            {
                title: <p className="scheduleDelivery__headerTitle">Время заказа, до</p>,
                dataIndex: 'timeOrder',
                className: 'min-width',
                align: 'left',
                width: 91,
                render: (timeOrder: string) => (
                    <p className="scheduleDelivery__cellText">{timeOrder}</p>
                ),
            },
            {
                title: <p className="scheduleDelivery__headerTitle">Выходные дни для заказа</p>,
                dataIndex: 'weekendsOrder',
                className: 'min-width',
                align: 'left',
                width: 125,
                render: (weekendsOrder: string) => (
                    <p className="scheduleDelivery__cellText">{weekendsOrder}</p>
                ),
            },

            ...props.columnsAdd,
        );

        return commonColumns;
    }

    const columns = getColumns();

    return (
        <Table
            id={props.id}
            loading={props.loading}
            // @ts-ignore
            columns={columns.filter((i: ColumnType) => !i.hidden)}
            dataSource={props.tableContent}
            size="small"
            pagination={{
                position: ['bottomLeft'],
                responsive: true,
                hideOnSinglePage: true,
                defaultPageSize: 10,
            }}
            scroll={{ x: 'max-content', y: props.scroll }}
            rowClassName={(record, index) =>
                record.rowClass +
                (record.isTemporarySchedule ? ' temporarySchedule' : '') +
                (index % 2 === 0 ? ' table-row-light' : ' table-row-dark')
            }
            onChange={props.onTableChange}
        />
    );
};
