import React from 'react'
import 'antd/dist/antd.css'
import './styles.css'
import {
    Button,
    Form,
    Popconfirm,
    Select,
    Table,
} from 'antd'
import {
    PenaltyRegistryFormPropsType,
    PenaltyRegistrySupplierTableContentType,
    TypePaymentOptions,
    IEditableCellProps,
} from 'types'
import { getColumnSearchProps, noWrapTitle } from 'modules/utils'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'
import {DownloadOutlined} from '@ant-design/icons'
const { Option } = Select

export const PenaltyRegistryForm: React.FC<PenaltyRegistryFormPropsType> = (props) => {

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
                            {props.paymentOptions.map(
                                (option: TypePaymentOptions) => (
                                    // @ts-ignore
                                    <Option key={option.id} value={option.id}>
                                        {option.value}
                                    </Option>
                                )
                            )}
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
            title: 'ПЕРИОД',
            dataIndex: 'date',
            key: 'date',
            align: 'left',
            responsive: ['sm'],
            ...getColumnSearchProps('period', 'по периоду'),
        },
        {
            title: 'СЕГМЕНТ',
            dataIndex: 'segment',
            key: 'segment',
            align: 'left',
            responsive: ['sm'],
            render: (
                segment: string
            ) => noWrapTitle(segment),
            ...getColumnSearchProps('segment', 'по сегменту'),
        },
        {
            title: noWrapTitle('УС, %'),
            dataIndex: 'serviceLevel',
            key: 'serviceLevel',
            align: 'right',
            responsive: ['sm'],
        },
        {
            title: 'НЕДОПОСТАВКА',
            children: [
                {
                    title: 'Количество',
                    dataIndex: 'quantity',
                    key: 'quantity',
                    align: 'right',
                    responsive: ['xs'],
                },
                {
                    title: 'Сумма',
                    dataIndex: 'sum',
                    key: 'sum',
                    align: 'right',
                    responsive: ['xs'],
                },
            ],
        },
        {
            title: 'ШТРАФ',
            children: [
                {
                    title: 'Процент',
                    dataIndex: 'penaltyPercentage',
                    key: 'penaltyPercentage',
                    align: 'right',
                    responsive: ['xs'],
                },
                {
                    title: 'Сумма',
                    dataIndex: 'penaltySum',
                    key: 'penaltySum',
                    align: 'right',
                    responsive: ['xs'],
                },
            ],
        },
        {
            title: noWrapTitle('РЕШЕНИЕ ООО "ДВ НЕВАДА"'),
            children: [
                {
                    title: 'Статус',
                    dataIndex: 'managerSolution',
                    key: 'managerSolution',
                    align: 'left',
                    responsive: ['xs'],
                    render: (
                        managerSolution: string
                    ) => noWrapTitle(managerSolution),
                    ...getColumnSearchProps('managerSolution', 'по статусу'),
                },
                {
                    title: noWrapTitle('К оплате'),
                    dataIndex: 'amountToPay',
                    key: 'amountToPay',
                    align: 'right',
                    responsive: ['xs'],
                },
                {
                    title: 'Комментарий',
                    dataIndex: 'comment',
                    key: 'comment',
                    align: 'left',
                    responsive: ['xs'],
                    ...getColumnSearchProps('comment', 'по комментарию'),
                },
                {
                    title: noWrapTitle('Основания'),
                    dataIndex: 'attachments',
                    responsive: ['xs'],
                    align: "center",
                    render: (
                        attachments: boolean,
                        record: PenaltyRegistrySupplierTableContentType
                    ) =>{
                        return attachments ? 
                        <Button
                        size='small'
                            className=""
                            onClick={()=>props.downloadFileClick(record.segmentId, record.date)}
                            title={"Скачать документы основания"}
                        >
                            <DownloadOutlined />
                        </Button> : ''
                    },
                },
            ],
        },
        {
            title: noWrapTitle('РЕШЕНИЕ ПОСТАВЩИКА'),
            children: [
                {
                    title: 'Статус',
                    dataIndex: 'supplierSolution',
                    key: 'supplierSolution',
                    align: 'left',
                    editable: true,
                    responsive: ['sm'],
                    onCell: (
                        record: PenaltyRegistrySupplierTableContentType
                    ) => ({
                        record,
                        inputType: 'text',
                        // dataIndex: col.dataIndex,
                        // title: col.title,
                        editing: props.isEditing(record),
                    }),
                },
                {
                    title: 'Действие',
                    dataIndex: 'action',
                    align: 'left',
                    //render: () => <a>Оформить</a>,
                    render: (
                        _: any,
                        record: PenaltyRegistrySupplierTableContentType
                    ) => getSupplierAction(record),
                },
            ],
        },
    ]

    function getSupplierAction(
        record: PenaltyRegistrySupplierTableContentType
    ) {
        if (
            record.isAvailable &&
            record.supplierSolution !== undefined &&
            record.supplierSolution !== ''
        )
            return (
                <Popconfirm
                    title="Вы уверены?"
                    okText="Да"
                    cancelText="Отмена"
                    onConfirm={(e) => props.onConfirmHandler(e, record)}
                >
                    <a>Оформить</a>
                </Popconfirm>
            )
    }

    return (
        <Form form={props.form} component={false}>
            <ConfigProvider locale={ruRU}>
                <Table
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
                    bordered
                    size={"small"}
                    scroll={{x: 'max-content'}}
                    pagination={{
                        position: ['bottomRight'],
                        responsive: true,
                        hideOnSinglePage: true,
                        onShowSizeChange: (current, size)=> props.setPageSize(size),
                        pageSize: props.pageSize,
                        // defaultPageSize: props.pageSize
                    }}
                    rowClassName={(record, index) =>
                        index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                    }
                />
            </ConfigProvider>
                <a
                    key="ref"
                    hidden={true}
                    download
                    href="# top"
                    id="downloadFile"
                >

                </a>,
        </Form>
    )
}
