import '../styles.css'
import './styles.css'
import {
    Button,
    DatePicker,
    Popconfirm,
    Select,
    Space,
    Spin,
    Table,
    Tag,
    Tooltip,
} from 'antd'
import {
    IScheduleTableApplication,
    IScheduleTableStatus,
    ITableScheduleAppProps,
} from 'types'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { Fragment } from 'react'
import {
    LoadingOutlined,
    EditOutlined,
    SendOutlined,
    DeleteOutlined,
} from '@ant-design/icons'
import {
    COLOR_GREEN_BUTTON,
    COLOR_PRIMARY_BUTTON,
    COLOR_RED_BUTTON,
} from 'const/constants'
import { getColumnSearchProps } from 'modules/utils'

export const TableScheduleApplication: React.FC<ITableScheduleAppProps> = (
    props
) => {
    const { Option } = Select
    const antIcon = <LoadingOutlined style={{ fontSize: 16 }} spin />

    function getColumns() {
        const commonColumns = [
            {
                title: 'Наименование',
                dataIndex: 'number',
                align: 'left',
                sorter: (a: { number: number }, b: { number: number }) =>
                    a.number - b.number,
                render: (number: number, record: IScheduleTableApplication) => {
                    return (
                        <Button
                            type="link"
                            onClick={() => {
                                props.scheduleApplicationInfo(
                                    record.sdApplicationId,
                                    record.number,
                                    <Tooltip
                                        placement="topLeft"
                                        title={record.commentStatus}
                                    >
                                        <Tag className={record.status.class}>
                                            {record.status.value}
                                        </Tag>
                                    </Tooltip>
                                )
                                props.setNeedApprovalSupplier(
                                    record.needApprovalSupplier
                                )
                            }}
                        >
                            Заявка №{number}
                        </Button>
                    )
                },
                ...getColumnSearchProps('name', 'Заявок'),
            },
            {
                title: (
                    <Fragment>
                        <DatePicker.RangePicker
                            className="range-picker"
                            format="DD.MM.YYYY"
                            size="small"
                            style={{ width: '89%' }}
                            locale={locale}
                            allowClear={false}
                            onChange={props.datePickerOnChangeHandler}
                            defaultValue={[
                                props.newStartDate.moment,
                                props.newEndDate.moment,
                            ]}
                        />
                        <Spin
                            style={{ marginLeft: '4px' }}
                            indicator={antIcon}
                            spinning={props.spinDate}
                        />
                    </Fragment>
                ),
                dataIndex: 'date',
                align: 'left',
            },
            {
                title: (
                    <Fragment>
                        <Select
                            style={{ width: '89%' }}
                            placeholder="Статус"
                            size="small"
                            defaultValue={props.statusParamsValue}
                            onChange={props.statusOnChange}
                        >
                            <Option key="None" value="None">
                                Все статусы
                            </Option>
                            {props.appStatuses.map(
                                (
                                    e: { id: string; value: string },
                                    index: number
                                ) => (
                                    <Option key={index} value={e.id}>
                                        {e.value}
                                    </Option>
                                )
                            )}
                        </Select>
                        <Spin
                            style={{ marginLeft: '4px' }}
                            indicator={antIcon}
                            spinning={props.spinStatus}
                        />
                    </Fragment>
                ),
                dataIndex: 'status',
                align: 'left',
                render: (
                    status: IScheduleTableStatus,
                    record: IScheduleTableApplication
                ) => {
                    return (
                        <Tooltip
                            placement="topLeft"
                            title={record.commentStatus}
                        >
                            <Tag className={status.class}>{status.value}</Tag>
                        </Tooltip>
                    )
                },
            },
            {
                title: (
                    <Fragment>
                        <Select
                            style={{ width: '89%' }}
                            placeholder="Кем создано"
                            size="small"
                            defaultValue={props.fromParamsValue}
                            onChange={props.fromOnChange}
                        >
                            <Option key="None" value="None">
                                Все создатели
                            </Option>
                            {props.appFrom.map(
                                (e: { id: string; value: string }) => (
                                    <Option key={e.id} value={e.id}>
                                        {e.value}
                                    </Option>
                                )
                            )}
                        </Select>
                        <Spin
                            style={{ marginLeft: '4px' }}
                            indicator={antIcon}
                            spinning={props.spinFrom}
                        />
                    </Fragment>
                ),
                dataIndex: 'author',
                align: 'left',
            },
            {
                title: 'Комментарий к заявке',
                dataIndex: 'comment',
                align: 'left',
                sorter: (
                    a: IScheduleTableApplication,
                    b: IScheduleTableApplication
                ) => a.comment.localeCompare(b.comment),
                ...getColumnSearchProps('comment', 'по комментарию'),
            },
            {
                title: 'Комментарий при согласовании',
                dataIndex: 'commentStatus',
                align: 'left',
                sorter: (
                    a: IScheduleTableApplication,
                    b: IScheduleTableApplication
                ) => a.commentStatus.localeCompare(b.commentStatus),
                ...getColumnSearchProps(
                    'commentStatus',
                    'по причинам отклонения'
                ),
            },
            {
                title: '',
                dataIndex: 'status',
                align: 'left',
                fixed: 'right',
                width: 150,
                render: (
                    status: IScheduleTableStatus,
                    record: IScheduleTableApplication
                ) => {
                    return (
                        <Fragment key={'action' + record.key}>
                            {status.editable && record.authorIsSupplier ? (
                                <Space size={2} direction="horizontal">
                                    <Tooltip
                                        title="Редактировать заявку"
                                        // key={status.value}
                                    >
                                        <Button
                                            className="button-action"
                                            icon={<EditOutlined />}
                                            style={{
                                                backgroundColor:
                                                    COLOR_GREEN_BUTTON,
                                                color: 'white',
                                            }}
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
                                                style={{
                                                    backgroundColor:
                                                        COLOR_PRIMARY_BUTTON,
                                                    color: 'white',
                                                }}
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
                                                style={{
                                                    backgroundColor:
                                                        COLOR_RED_BUTTON,
                                                    color: 'white',
                                                }}
                                                // ghost={true}
                                                shape="circle"
                                            />
                                        </Popconfirm>
                                    </Tooltip>
                                </Space>
                            ) : (
                                ''
                            )}
                        </Fragment>
                    )
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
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
                onShowSizeChange: (current, size) => props.setPageSize(size),
                pageSize: props.pageSize,
                size: 'small',
            }}
        />
    )
}
