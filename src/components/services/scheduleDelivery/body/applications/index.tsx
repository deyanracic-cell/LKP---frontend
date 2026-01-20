import { FC, Fragment } from 'react';

import { LoadingOutlined, SendOutlined } from '@ant-design/icons';
import { Button, DatePicker, Popconfirm, Space, Spin, Table, Tag, Tooltip } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { IApplicationsResponse, IScheduleTableStatus } from 'api/scheduleDelivery/types';
import { ButtonActionIcon } from 'components/ui/buttonActionIcon/buttonActionIcon';
import { ReactComponent as CancelIcon } from 'icons/cancel.svg';
import { ReactComponent as EditIcon } from 'icons/edit.svg';
import { getColumnSearchProps } from 'modules/utils';
import { DateFormat, ITableScheduleAppProps } from 'types';

import { SelectAuthor } from './selectAuthor';
import { SelectStatuses } from './selectStatuses';

import '../styles.css';
import './styles.css';

export const TableScheduleApplication: FC<ITableScheduleAppProps> = (props) => {
    const antIcon = <LoadingOutlined style={{ fontSize: 12 }} spin rev={undefined} />;

    const columns = [
        {
            title: <p className="scheduleDelivery__headerTitle">Наименование</p>,
            dataIndex: 'number',
            align: 'left',
            width: 156,
            sorter: (a: { number: number }, b: { number: number }) => a.number - b.number,
            render: (number: number, record: IApplicationsResponse) => (
                <Button
                    type="link"
                    onClick={() => {
                        props.scheduleApplicationInfo(
                            record.sdApplicationId,
                            record.number,
                            <Tooltip placement="topLeft" title={record.commentStatus}>
                                <Tag className={record.status.class}>{record.status.value}</Tag>
                            </Tooltip>,
                            record.needApprovalSupplier,
                        );
                    }}
                >
                    <p className="scheduleDelivery__cellText scheduleDelivery__cellText_active">
                        Заявка №{number}
                    </p>
                </Button>
            ),
            ...getColumnSearchProps('number', 'Заявок'),
        },
        {
            title: (
                <DatePicker.RangePicker
                    className="range-picker"
                    format={DateFormat.toStringDDDot}
                    size="small"
                    locale={locale}
                    allowClear={false}
                    onChange={props.datePickerOnChangeHandler}
                    defaultValue={[props.newStartDate.dayjs, props.newEndDate.dayjs]}
                    suffixIcon={
                        <Spin
                            style={{ marginLeft: '4px' }}
                            indicator={antIcon}
                            spinning={props.spinDate}
                        />
                    }
                />
            ),
            width: 171,
            dataIndex: 'date',
            align: 'left',
            render: (date: string) => <p className="scheduleDelivery__cellText">{date}</p>,
        },
        {
            title: (
                <SelectStatuses
                    statusParamsValue={props.statusParamsValue}
                    statusOnChange={props.statusOnChange}
                    spin={props.spinStatus}
                />
            ),
            dataIndex: 'status',
            align: 'left',
            width: 121,
            render: (status: IScheduleTableStatus, record: IApplicationsResponse) => (
                <Tooltip placement="topLeft" title={record.commentStatus}>
                    <Tag className={`${status.class} scheduleDelivery__cellText`}>
                        {status.value}
                    </Tag>
                </Tooltip>
            ),
        },
        {
            title: (
                <SelectAuthor
                    fromParamsValue={props.fromParamsValue}
                    fromOnChange={props.fromOnChange}
                    spin={props.spinFrom}
                    user={props.user}
                />
            ),
            dataIndex: 'author',
            align: 'left',
            render: (author: string) => <p className="scheduleDelivery__cellText">{author}</p>,
        },
        {
            title: <p className="scheduleDelivery__headerTitle">Комментарий к заявке</p>,
            dataIndex: 'comment',
            align: 'left',
            sorter: (a: IApplicationsResponse, b: IApplicationsResponse) =>
                a.comment.localeCompare(b.comment),
            ...getColumnSearchProps('comment', 'по комментарию'),
            render: (comment: string) => <p className="scheduleDelivery__cellText">{comment}</p>,
        },
        {
            title: <p className="scheduleDelivery__headerTitle">Комментарий при согласовании</p>,
            dataIndex: 'commentStatus',
            align: 'left',
            sorter: (a: IApplicationsResponse, b: IApplicationsResponse) =>
                a.commentStatus.localeCompare(b.commentStatus),
            ...getColumnSearchProps('commentStatus', 'по причинам отклонения'),
            render: (commentStatus: string) => (
                <p className="scheduleDelivery__cellText">{commentStatus}</p>
            ),
        },
        {
            title: <p className="scheduleDelivery__headerTitle">Действия</p>,
            dataIndex: 'status',
            align: 'left',
            fixed: 'right',
            width: 90,
            render: (status: IScheduleTableStatus, record: IApplicationsResponse) => (
                <Fragment key={`action${record.key}`}>
                    {status.editable && record.authorIsSupplier ? (
                        <Space size={2} direction="horizontal">
                            <ButtonActionIcon
                                title="Редактировать заявку"
                                className="action-accept"
                                icon={<EditIcon />}
                                onClick={() => {
                                    props.scheduleApplicationEditData(
                                        record.sdApplicationId,
                                        record.number,
                                        record.comment || '',
                                    );
                                }}
                            />
                            <Popconfirm
                                title="Отправить заявку на согласование?"
                                okText="Да"
                                cancelText="Отмена"
                                onConfirm={() => {
                                    props.sendSheduleApplication(record.sdApplicationId);
                                }}
                            >
                                <ButtonActionIcon
                                    title="Отправить заявку на согласование"
                                    className="action-send"
                                    icon={
                                        <SendOutlined rev={undefined} style={{ color: 'white' }} />
                                    }
                                />
                            </Popconfirm>
                            <Popconfirm
                                title="Удалить заявку?"
                                okText="Да"
                                cancelText="Отмена"
                                onConfirm={() => {
                                    props.deleteSheduleApplication(record.sdApplicationId);
                                }}
                            >
                                <ButtonActionIcon
                                    title="Удалить заявку?"
                                    className="action-cancel"
                                    icon={<CancelIcon />}
                                />
                            </Popconfirm>
                        </Space>
                    ) : (
                        ''
                    )}
                </Fragment>
            ),
        },
    ];

    return (
        <Table
            id="application-table"
            class="application-table TableScheduleApplication"
            loading={props.loading}
            // @ts-ignore
            columns={columns}
            dataSource={props.tableContent}
            bordered
            size="small"
            pagination={{
                position: ['bottomRight'],
                responsive: true,
                hideOnSinglePage: true,
                onShowSizeChange: (_, size) => props.setPageSize(size),
                pageSize: props.pageSize,
                size: 'small',
            }}
            rowClassName={(record) => (record.isTemporarySchedule ? ' temporarySchedule' : '')}
        />
    );
};
