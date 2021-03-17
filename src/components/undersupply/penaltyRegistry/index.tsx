import React from 'react'
import 'antd/dist/antd.css'
import './styles.css'
import { Button, Form, Input, Select, Space, Spin, Table } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import {
    PenaltyRegistryFormPropsType,
    PenaltyRegistrySupplierTableContentType,
    TypePaymentOptions,
    IEditableCellProps,
} from 'types'
import MenuPenaltyRegistryContainer from 'containers/services/undersupply/menuPenaltyRegistry'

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
                                    <Option key={option.id}>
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
            <div style={{ padding: 8 }}>
                <Input
                    ref={(node) => {
                        searchInput = node
                    }}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={(e) =>
                        setSelectedKeys(e.target.value ? [e.target.value] : [])
                    }
                    onPressEnter={() =>
                        props.handleSearch(selectedKeys, confirm, dataIndex)
                    }
                    style={{ width: 188, marginBottom: 8, display: 'block' }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() =>
                            props.handleSearch(selectedKeys, confirm, dataIndex)
                        }
                        icon={<SearchOutlined />}
                        size="small"
                        style={{ width: 90 }}
                    >
                        Search
                    </Button>
                    <Button
                        onClick={() => props.handleReset(clearFilters)}
                        size="small"
                        style={{ width: 90 }}
                    >
                        Reset
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => (
            <SearchOutlined
                style={{ color: filtered ? '#1890ff' : undefined }}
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
            title: 'Период',
            width: 30,
            dataIndex: 'date',
            key: 'date',
            align: 'left',
            ...getColumnSearchProps('period'),
        },
        {
            title: 'Сегмент',
            width: 150,
            dataIndex: 'segment',
            key: 'segment',
            align: 'left',
            ...getColumnSearchProps('segment'),
        },
        {
            title: 'Уровень сервиса (чистый, %)',
            dataIndex: 'serviceLevel',
            key: 'serviceLevel',
            width: 10,
            align: 'right',
        },
        {
            title: 'Недопоставка',
            children: [
                {
                    title: 'Количество',
                    dataIndex: 'quantity',
                    key: 'quantity',
                    width: 50,
                    align: 'right',
                },
                {
                    title: 'Сумма',
                    dataIndex: 'sum',
                    key: 'sum',
                    width: 50,
                    align: 'right',
                },
            ],
        },
        {
            title: 'Штраф',
            children: [
                {
                    title: 'Процент',
                    dataIndex: 'penaltyPercentage',
                    key: 'penaltyPercentage',
                    width: 20,
                    align: 'right',
                },
                {
                    title: 'Сумма',
                    dataIndex: 'penaltySum',
                    key: 'penaltySum',
                    width: 50,
                    align: 'right',
                },
            ],
        },
        {
            title: 'Решение ООО "Невада-Восток"',
            children: [
                {
                    title: 'Статус',
                    dataIndex: 'managerSolution',
                    key: 'managerSolution',
                    width: 100,
                    align: 'left',
                    ...getColumnSearchProps('period'),
                },
                {
                    title: 'К оплате',
                    dataIndex: 'amountToPay',
                    key: 'amountToPay',
                    width: 50,
                    align: 'right',
                },
                {
                    title: 'Комментарий',
                    dataIndex: 'comment',
                    key: 'comment',
                    width: 100,
                    align: 'left',
                    ...getColumnSearchProps('period'),
                },
            ],
        },
        {
            title: 'Решение поставщика',
            dataIndex: 'supplierSolution',
            key: 'supplierSolution',
            width: 100,
            align: 'left',
            editable: true,
            onCell: (record: PenaltyRegistrySupplierTableContentType) => ({
                record,
                inputType: 'text',
                // dataIndex: col.dataIndex,
                // title: col.title,
                editing: props.isEditing(record),
            }),
        },
    ]

    return (
        <Form form={props.form} component={false}>
            <Spin size="large" spinning={props.loading} delay={300}>
                <MenuPenaltyRegistryContainer
                    period={props.period}
                    setPeriod={props.setPeriod}
                />
                <Table
                    className="penalty-registry"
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
                        index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                    }
                />
            </Spin>
        </Form>
    )
}

export default PenaltyRegistryForm
