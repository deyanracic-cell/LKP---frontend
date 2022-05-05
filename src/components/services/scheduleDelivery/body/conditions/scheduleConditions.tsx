import 'antd/dist/antd.css'
import '../styles.css'
import './stylesConditions.css'
import { Button, Table, Tag, Tooltip } from 'antd'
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
import { getColumnSearchProps } from 'modules/utils'

export const TableScheduleConditions: React.FC<
    ITableScheduleConditionsFormProps
> = (props) => {
    const sharedOnCell = (record: IScheduleTableConditionsContent) => {
        if (record.isCommon) {
            return { colSpan: 0 }
        }
    }
    function getColumns() {
        const commonColumns = [
            {
                title: 'Формат магазина',
                dataIndex: 'arrFormats',
                key: 'arrFormats',
                align: 'left',
                fixed: 'left',
                // width: 100,
                render: (
                    arrFormats: string[],
                    record: IScheduleTableConditionsContent
                ) => {
                    return record.isCommon ? (
                        <span style={{ textAlign: 'center' }}>ОБЩИЕ УСЛОВИЯ ПОСТАВКИ</span>
                    ) : (
                        <span>
                            {arrFormats.map((i: string) => (
                                <span key={i}>
                                    {i} <br />
                                </span>
                            ))}
                        </span>
                    )
                },
                onCell: (record: IScheduleTableConditionsContent) => ({
                    colSpan: record.isCommon ? 4 : 1,
                }),
                ...getColumnSearchProps('arrFormats', 'по форматам'),
            },
            {
                title: 'Регион',
                dataIndex: 'arrRegions',
                key: 'arrRegions',
                className:'min-width',
                align: 'left',
                fixed: 'left',
                // width: 100,
                render: (arrRegions: string[]) => {
                    return (
                        <span>
                            {arrRegions.map((i: string) => (
                                <span key={i}>
                                    {i} <br />
                                </span>
                            ))}
                        </span>
                    )
                },
                onCell: sharedOnCell,
                ...getColumnSearchProps('arrRegions', 'по регионам'),
            },
            {
                title: 'Город',
                dataIndex: 'arrCities',
                key: 'arrCities',
                align: 'left',
                fixed: 'left',
                // width: 100,
                render: (arrCities: string[]) => {
                    return (
                        <span>
                            {arrCities.map((i: string) => (
                                <span key={i}>
                                    {i} <br />
                                </span>
                            ))}
                        </span>
                    )
                },
                onCell: sharedOnCell,
                ...getColumnSearchProps('arrCities', 'по городам'),
            },
            {
                title: 'Магазин',
                dataIndex: 'arrStores',
                key: 'arrStores',
                align: 'left',
                fixed: 'left',
                // width: 350,
                render: (arrStores: string[]) => {
                    return (
                        <span>
                            {arrStores.map((i: string) => (
                                <span key={i}>
                                    {i} <br />
                                </span>
                            ))}
                        </span>
                    )
                },
                onCell: sharedOnCell,
                ...getColumnSearchProps('arrStores', 'по магазинам'),
            },
            {
                title: 'Товарная группа',
                dataIndex: 'waresGroups',
                key: 'waresGroups',
                align: 'left',
                // fixed: 'left',
                width: 200,
                render: (waresGroups: IValue[]) => {
                    return (
                        <span>
                            {waresGroups.map((i: IValue) => (
                                <span key={i.id}>
                                    <Tag className="waresroup-tag" key={i.id}>
                                        {i.value}
                                    </Tag>
                                    <br />
                                </span>
                            ))}
                        </span>
                    )
                },
                ...getColumnSearchProps(
                    'valueWaresGroups',
                    'по товарной группе'
                ),
                // onCell: sharedOnCell,
            },
            {
                title: <span>&deg;Т режим</span>,
                dataIndex: 'tempMode',
                key: 'tempMode',
                align: 'left',
                width: 100,
                //@ts-ignore
                render: (tempMode: IValue[]) => {
                    return (
                        <span>
                            {tempMode.map((i: IValue) => (
                                <span key={i.id}>
                                    {i.value} <br />
                                </span>
                            ))}
                        </span>
                    )
                },
                // onCell: sharedOnCell,
            },
            {
                title: 'Производитель',
                dataIndex: 'producers',
                key: 'producers',
                align: 'left',
                width: 160,
                //@ts-ignore
                render: (producers: IValue[]) => {
                    return (
                        <span>
                            {producers.map((i: IValue) => (
                                <span key={i.id}>
                                    {i.value} <br />
                                </span>
                            ))}
                        </span>
                    )
                },
                ...getColumnSearchProps('valueProducers', 'по производителю'),
                // onCell: sharedOnCell,
            },
            {
                title: 'Способ отправки',
                dataIndex: 'sendingValue',
                key: 'sendingValue',
                align: 'left',
                // width: 100,
                //@ts-ignore
                sorter: (a, b) => a.sendingValue.localeCompare(b.sendingValue),
                ...getColumnSearchProps('sending', 'по способам отправки'),
            },
            {
                title: 'Периодичность поставки',
                dataIndex: 'periodicityString',
                key: 'periodicityString',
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
                align: 'left',
                width: 130,
                render: (deliveryDays: IScheduleDeliveryDays[]) => {
                    return (
                        <span>
                            {deliveryDays.map((i: IScheduleDeliveryDays) => (
                                <span key={i.day}>
                                    {i.day} - {i.orderDays} <br />
                                </span>
                            ))}
                        </span>
                    )
                },
            },
            {
                title: 'Время заказа, до',
                dataIndex: 'timeOrder',
                key: 'timeOrder',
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
                            <Tooltip
                                title="Редактировать условия поставки"
                                key={record.key}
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
                                        props.editScheduleDelivery(
                                            record,
                                            record.isCommon
                                        )
                                    }}
                                />
                            </Tooltip>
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
                //@ts-ignore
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
                    index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                }
                sticky={true}
            />
        </ConfigProvider>
    )
}
