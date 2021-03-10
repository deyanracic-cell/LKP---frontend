import React from 'react'
import 'antd/dist/antd.css'
import './styles.css'
import { Button, Form, Input, Select, Space, Table, Drawer } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import {
    PenaltyRegistrySupplierTableContentType,
    TypePaymentOptions,
} from 'types'

interface IEditableCellProps extends React.HTMLAttributes<HTMLElement> {
    editing: boolean
    dataIndex: string
    title: any
    inputType: 'text'
    record: PenaltyRegistrySupplierTableContentType
    index: number
    children: React.ReactNode
}

const { Option } = Select

function PenaltyRegistryForm(props: any) {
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
                    <Form.Item name={record.key}>
                        <Select
                            allowClear={true}
                            placeholder="Решение"
                            onChange={(value) => {
                                props.supplierSolutionOnChangeHandler(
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
        // <div className="site-drawer-render-in-current-wrapper">
        <Drawer
            placement="bottom"
            closable={true}
            onClose={props.onCloseHandler}
            visible={props.penaltyRegistryVisible}
            // getContainer={false}
            //bodyStyle={{ paddingTop: 80 }}
            height={'80%'}
        >
            <Form
                form={props.form}
                component={false}
                initialValues={props.formInitialValues}
            >
                <Table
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
                    rowClassName="editable-row"
                    pagination={{
                        position: ['bottomRight'],
                        responsive: true,
                    }}
                />
            </Form>
        </Drawer>
        // </div>
    )
}

export default PenaltyRegistryForm
