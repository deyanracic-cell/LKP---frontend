import React from 'react'
import 'antd/dist/antd.css'
import './styles.css'
import {
    Button,
    Form,
    Input,
    Popconfirm,
    Select,
    Space,
    Spin,
    Table,
} from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import {
    PenaltyRegistryFormPropsType,
    PenaltyRegistrySupplierTableContentType,
    TypePaymentOptions,
    IEditableCellProps,
} from 'types'
import PageHeaderPenaltyRegistryContainer from 'containers/services/undersupply/pageHeaderPenaltyRegistry'
import ParametersTableSupplierContainer from '../../../../containers/services/undersupply/parametersTableSupplier'

const { Option } = Select

function PenaltyRegistryForm(props: PenaltyRegistryFormPropsType) {
    let searchInput: any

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

    const getColumnSearchProps = (dataIndex: string) => ({
        // @ts-ignore
        filterDropdown: ({
            // @ts-ignore
            setSelectedKeys,
            // @ts-ignore
            selectedKeys,
            // @ts-ignore
            confirm,
            // @ts-ignore
            clearFilters,
        }) => (
            <div className="div-search">
                <Input
                    className="input-search"
                    ref={(node) => {
                        searchInput = node
                    }}
                    placeholder={`Поиск ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={(e) =>
                        setSelectedKeys(e.target.value ? [e.target.value] : [])
                    }
                    onPressEnter={() =>
                        props.handleSearch(selectedKeys, confirm, dataIndex)
                    }
                />
                <Space>
                    <Button
                        className="button-search"
                        type="primary"
                        onClick={() =>
                            props.handleSearch(selectedKeys, confirm, dataIndex)
                        }
                        icon={<SearchOutlined />}
                        size="small"
                    >
                        Поиск
                    </Button>
                    <Button
                        className="button-search"
                        onClick={() => props.handleReset(clearFilters)}
                        size="small"
                    >
                        Сбросить
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => (
            <SearchOutlined
                className={filtered ? 'search-outlined' : undefined}
            />
        ),
        onFilter: (value: string, record: any) =>
            record[dataIndex]
                ? record[dataIndex]
                      .toString()
                      .toLowerCase()
                      .includes(value.toLowerCase())
                : '',
        onFilterDropdownVisibleChange: (visible: boolean) => {
            if (visible) {
                setTimeout(() => searchInput.select(), 100)
            }
        },
    })

    const columns = [
        {
            title: 'ПЕРИОД',
            dataIndex: 'date',
            key: 'date',
            align: 'left',
            responsive: ['sm'],
            ...getColumnSearchProps('period'),
        },
        {
            title: 'СЕГМЕНТ',
            dataIndex: 'segment',
            key: 'segment',
            align: 'left',
            responsive: ['sm'],
            ...getColumnSearchProps('segment'),
        },
        {
            title: 'УРОВЕНЬ СЕРВИСА',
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
            title: 'РЕШЕНИЕ ООО "НЕВАДА-ВОСТОК"',
            children: [
                {
                    title: 'Статус',
                    dataIndex: 'managerSolution',
                    key: 'managerSolution',
                    align: 'left',
                    responsive: ['xs'],
                    ...getColumnSearchProps('period'),
                },
                {
                    title: 'К оплате',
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
                    ...getColumnSearchProps('period'),
                },
            ],
        },
        {
            title: 'РЕШЕНИЕ ПОСТАВЩИКА',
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
            record.supplierSolution != undefined &&
            record.supplierSolution != ''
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
            <Spin size="large" spinning={props.loading} delay={300}>
                <div className="div-table">
                    {/*<MenuPenaltyRegistryContainer
                        period={props.period}
                        setPeriod={props.setPeriod}
                    />*/}
                    <PageHeaderPenaltyRegistryContainer />
                    <Table
                        className="penalty-table"
                        components={{
                            body: {
                                cell: EditableCell,
                            },
                        }}
                        // @ts-ignore
                        columns={columns}
                        dataSource={props.tableContent}
                        bordered
                        size="small"
                        pagination={{
                            position: ['bottomRight'],
                            responsive: true,
                            pageSize: 7,
                        }}
                        rowClassName={(record, index) =>
                            index % 2 === 0
                                ? 'table-row-light'
                                : 'table-row-dark'
                        }
                    />
                </div>
            </Spin>
        </Form>
    )
}

export default PenaltyRegistryForm
