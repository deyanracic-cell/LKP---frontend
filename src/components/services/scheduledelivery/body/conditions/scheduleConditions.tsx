import 'antd/dist/antd.css'
import '../styles.css'
import './stylesConditions.css'
import { Button, Table, Tag, Tooltip } from 'antd'
import { IScheduleDeliveryProducer, IScheduleDeliveryWaresGroup, ScheduleTableConditionsContentType, TableScheduleConditionsFormPropsType } from 'types'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'
import { Fragment } from 'react'
import { EditOutlined} from '@ant-design/icons'
import { COLOR_GREEN_BUTTON } from 'const/constants'

function TableScheduleConditions(props: TableScheduleConditionsFormPropsType) {

    const sharedOnCell = (record:ScheduleTableConditionsContentType) => {
        if (record.isCommon) {
          return { colSpan: 0 };
        }
      };
    function getColumns() {
        const commonColumns = [
            {
                title: 'Формат магазина',
                dataIndex: 'arrFormats',
                key: 'arrFormats',
                align: 'center',
                fixed: 'left',
                // width: 100,
                render: (arrFormats:string[], record:ScheduleTableConditionsContentType) => {   
                    return record.isCommon ? <span>ОБЩИЕ УСЛОВИЯ ПОСТАВКИ</span> :<span>
                        {arrFormats.map((i:string) => 
                        <span key={i}>{i} <br/></span>
                        )}
                    </span>
                },
                onCell: (record:ScheduleTableConditionsContentType) => ({
                  colSpan: record.isCommon ? 3: 1,
                }),
                ...props.getColumnSearchProps('arrFormats', 'по форматам'),
            },
            {
                title: 'Город',
                dataIndex: 'arrCities',
                key: 'arrCities',
                align: 'left',
                fixed: 'left',
                // width: 100,
                render: (arrCities:string[]) => {   
                    return<span>
                        {arrCities.map((i:string) => 
                        <span key={i}>{i} <br/></span>
                        )}
                    </span>
                },
                onCell: sharedOnCell,
                ...props.getColumnSearchProps('arrCities', 'по городам'),
            },
            {
                title: 'Магазин',
                dataIndex: 'arrShops',
                key: 'arrShops',
                align: 'left',
                fixed: 'left',
                // width: 350,
                render: (arrShops:string[]) => {   
                    return<span>
                        {arrShops.map((i:string) => 
                        <span key={i}>{i} <br/></span>
                        )}
                    </span>
                },
                onCell: sharedOnCell,
                ...props.getColumnSearchProps('arrShops', 'по магазинам'),
            },
            {
                title: 'Товарная группа',
                dataIndex: 'waresGroups',
                key: 'waresGroups',
                align: 'left',
                // fixed: 'left',
                width: 200,
                render: (waresGroups:IScheduleDeliveryWaresGroup[]) => {   
                    return<span>
                        {waresGroups.map((i:IScheduleDeliveryWaresGroup) => 
                        <span><Tag className="waresroup-tag" key={i.id}>{i.value}</Tag><br/></span>
                        )}
                    </span>
                },
                // onCell: sharedOnCell,
            },
            {
                title: 'Температурный режим',
                dataIndex: 'tempMode',
                key: 'tempMode',
                align: 'left',
                width: 130,
                //@ts-ignore
                render: (tempMode:{id: string, value: string}[]) => {   
                    return<span>
                        {tempMode.map((i:{id: string, value: string}) => 
                        <span key={i.id}>{i.value} <br/></span>
                        )}
                    </span>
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
                render: (producers:IScheduleDeliveryProducer[]) => {   
                    return<span>
                        {producers.map((i:IScheduleDeliveryProducer) => 
                        <span key={i.id}>{i.value} <br/></span>
                        )}
                    </span>
                },
                // onCell: sharedOnCell,
            },
            {
                title: 'Периодичность поставки',
                dataIndex: 'periodicityString',
                key: 'periodicityString',
                align: 'left',
                width: 140,
            },
            {
                title: 'Выходные дни для заказа',
                dataIndex: 'weekendsOrder',
                key: 'weekendsOrder',
                align: 'left',
                width: 110,
            },
            {
                title: 'Время заказа, до',
                dataIndex: 'timeOrder',
                key: 'timeOrder',
                align: 'left',
                width: 100,
            },
            {
                title: 'Способ отправки',
                dataIndex: 'sendingValue',
                key: 'sendingValue',
                align: 'left',
                width: 100,
                //@ts-ignore
                sorter: (a, b) => a.sendingValue.localeCompare(b.sendingValue),
                ...props.getColumnSearchProps('sending', 'по способам отправки'),
            },
            {
                title: <span>Кол-во дней <br/>до заказа</span>,
                dataIndex: 'orderDays',
                key: 'orderDays',
                align: 'left',
                width: 110,
            },
            {
                title: <span>Дни <br/> поставки</span>,
                dataIndex: 'dayDelivery',
                key: 'dayDelivery',
                align: 'left',
                width: 110,
            },
            {
                title: 'Выходные дни для отгрузки',
                dataIndex: 'weekendsDelivery',
                key: 'weekendsDelivery',
                align: 'left',
                width: 110,
            },
            {
                title: '',
                dataIndex: 'key',
                key: 'key',
                align: 'left',
                fixed: 'right',
                // width: 200,
                render: (text:string, record:ScheduleTableConditionsContentType) => {                    
                    return <Fragment>
                        <Tooltip
                            title="Редактировать условия поставки"
                            key={record.key}
                        >
                        <Button
                            className="button-action"
                            icon={<EditOutlined/>}
                            style={{backgroundColor: COLOR_GREEN_BUTTON, color: 'white'}}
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
                },
            }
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
                size={"small"}
                pagination={false}
                scroll={{ x: 'max-content'}} 
                rowClassName={(record, index) =>
                    index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                }
                sticky={true}
            />
        </ConfigProvider>
    )
}

export default TableScheduleConditions
