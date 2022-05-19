import 'antd/dist/antd.css'
import '../styles.css'
import './styles.css'
import { Button, Col, DatePicker, Popconfirm, Row, Select, Space, Spin, Table, Tag, Tooltip } from 'antd'
import {  IScheduleTableApplication, IScheduleTableStatus, ITableScheduleAppProps } from 'types'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { Fragment } from 'react'
import { LoadingOutlined, EditOutlined, SendOutlined, DeleteOutlined} from '@ant-design/icons'
import { COLOR_GREEN_BUTTON, COLOR_PRIMARY_BUTTON, COLOR_RED_BUTTON, } from 'const/constants'
import { getColumnSearchProps } from 'modules/utils'


export const TableScheduleApplication: React.FC<ITableScheduleAppProps> = (props) => {
    const { Option } = Select;
    const antIcon = <LoadingOutlined style={{ fontSize: 16 }} spin />;

    function getColumns() {
        const commonColumns = [
            {
                title: 'Наименование',
                dataIndex: 'number',
                key: 'number',
                align: 'left',
                sorter: (a: { number: number }, b: { number: number }) =>
                    a.number - b.number,
                render: (number:number, record: IScheduleTableApplication) => {
                    return <Button type="link" 
                    onClick={() => {
                        props.scheduleApplicationInfo(
                            record.sdApplicationId,
                            record.number,
                            <Tooltip placement="topLeft" title={record.commentStatus}><Tag className={record.status.class}>{record.status.value}</Tag></Tooltip>
                        )
                        props.setNeedApprovalSupplier(record.needApprovalSupplier)
                    }}>Заявка №{number}</Button>
                },
                ...getColumnSearchProps('name', 'Заявок'),
            },
            {
                title: <Fragment>
                        <DatePicker.RangePicker
                            className="range-picker"
                            format="DD.MM.YYYY"
                            size="small"
                            style={{width: '89%'}}
                            locale={locale}
                            allowClear={false}
                            onChange={props.datePickerOnChangeHandler}
                            defaultValue={[props.newStartDate.moment, props.newEndDate.moment]}
                        />
                        <Spin style={{marginLeft: '4px'}} indicator={antIcon} spinning={props.spinDate}/>
                        </Fragment>,
                dataIndex: 'date',
                key: 'date',
                align: 'left',
            },
            {
                title: <Fragment>
                        <Select
                            style={{ width: "89%" }}
                            placeholder="Статус"
                            size="small"
                            defaultValue={props.statusParamsValue}
                            onChange={props.statusOnChange}
                            >
                                <Option key="None" value="None">Все статусы</Option>
                                {props.appStatuses.map((e:{id:string, value:string}, index: number) => (
                                    <Option  key={index} value={e.id}>{e.value}</Option>
                                ))}
                            </Select>
                            <Spin style={{marginLeft: '4px'}} indicator={antIcon} spinning={props.spinStatus}/>
                        </Fragment>,
                dataIndex: 'status',
                key: 'status',
                align: 'left',
                render: (status:IScheduleTableStatus, record: IScheduleTableApplication) => {
                    return <Tooltip placement="topLeft" title={record.commentStatus}><Tag className={status.class}>{status.value}</Tag></Tooltip>
                },
            },
            {
                title: <Fragment>
                        <Select
                            style={{ width: "89%" }}
                            placeholder="Кем создано"
                            size="small"
                            defaultValue={props.fromParamsValue}
                            onChange={props.fromOnChange}
                            >
                                <Option key="None" value="None">Все создатели</Option>
                                {props.appFrom.map((e:{id:string, value:string}) => (
                                    <Option key={e.id} value={e.id}>{e.value}</Option>
                                ))}
                        </Select>
                        <Spin style={{marginLeft: '4px'}} indicator={antIcon} spinning={props.spinFrom}/>
                        </Fragment>,
                dataIndex: 'applicant',
                key: 'applicant',
                align: 'left',
            },
            {
                title: 'Комментарий к заявке',
                dataIndex: 'comment',
                key: 'comment',
                align: 'left',
                sorter: (a:IScheduleTableApplication, b:IScheduleTableApplication) =>a.comment.localeCompare(b.comment),
                ...getColumnSearchProps('comment', 'по комментарию'),
            },
            {
                title: 'Комментарий при согласовании',
                dataIndex: 'commentStatus',
                key: 'commentStatus',
                align: 'left',
                sorter: (a:IScheduleTableApplication, b:IScheduleTableApplication) =>a.commentStatus.localeCompare(b.commentStatus),
                ...getColumnSearchProps('commentStatus', 'по причинам отклонения'),
            },
            {
                title: '',
                dataIndex: 'status',
                key: 'status',
                align: 'left',
                fixed: 'right',
                width: 150,
                render: (status:IScheduleTableStatus, record: IScheduleTableApplication) => {
                    return <Fragment key={'action'+record.key}>
                        {status.editable ? 
                        <Space size={2} direction='horizontal'>
                            <Tooltip
                            title="Редактировать условия поставки"
                            // key={status.value}
                            >
                                <Button
                                    className="button-action"
                                    icon={<EditOutlined/>}
                                    style={{backgroundColor: COLOR_GREEN_BUTTON, color: 'white'}}
                                    // ghost={true}
                                    shape="circle"
                                    onClick={() => {
                                        props.scheduleApplicationEditData(
                                            record.sdApplicationId,
                                            record.number,
                                            record.comment
                                        )
                                    }}
                                />
                            </Tooltip> 
                            <Tooltip
                            title="Отправить заявку на согласование"
                            // key={status.value}
                            >
                            <Popconfirm
                                title="Отправить заявку на согласование?"
                                okText="Да"
                                cancelText="Отмена"
                                onConfirm={() => {
                                    props.sendSheduleApplication(
                                        record.sdApplicationId
                                    )
                                }}
                            >
                                <Button 
                                    className="button-action"
                                    icon={<SendOutlined />}
                                    style={{backgroundColor: COLOR_PRIMARY_BUTTON, color: 'white'}}
                                    // ghost={true}
                                    shape="circle"
                                />
                            </Popconfirm>
                            </Tooltip>  
                            <Tooltip
                            title=""
                            // key={status.value}
                            >
                            <Popconfirm
                                title="Удалить заявку?"
                                okText="Да"
                                cancelText="Отмена"
                                onConfirm={() => {
                                    props.deleteSheduleApplication(
                                        record.sdApplicationId
                                    )
                                }}
                            >
                                <Button 
                                    className="button-action"
                                    icon={<DeleteOutlined />}
                                    style={{backgroundColor: COLOR_RED_BUTTON, color: 'white'}}
                                    // ghost={true}
                                    shape="circle"
                                />
                            </Popconfirm>
                            </Tooltip> 
                        </Space>
                        : ''}
                    </Fragment>
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                id="application-table"
                class="application-table"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.tableContent}
                // sticky={true}
                bordered
                size="small"
                pagination={{
                    position: ['bottomRight'],
                    responsive: true,
                    hideOnSinglePage: true,
                    onShowSizeChange: (current, size)=> props.setPageSize(size),
                    pageSize: props.pageSize,
                    size:"small"
                    // defaultPageSize: props.pageSize
                }}
                // scroll={{ x: 'max-content', y: props.scroll }}
                // summary={pageData => (
                //     <Table.Summary fixed='bottom'>
                //     <Table.Summary.Row>
                //         <Table.Summary.Cell index={0} colSpan={2}>
                //         </Table.Summary.Cell>
                //         <Table.Summary.Cell index={2} colSpan={4} >
                //             <Row justify="end" align="middle">
                //                 <Col>
                //                     <Button onClick={props.openCommon} className="green">Изменить общие правила</Button>
                //                     <Button style={{marginLeft: '8px'}} onClick={props.openNotCommon} className="primary">Добавить заявку по индивидуальному графику</Button></Col>
                //             </Row>
                //         </Table.Summary.Cell>
                //     </Table.Summary.Row>
                //     </Table.Summary>
                // )}
            />
        </ConfigProvider>
    )
}
