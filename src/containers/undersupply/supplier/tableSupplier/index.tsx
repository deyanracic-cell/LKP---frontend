import React, {useEffect, useState} from 'react';
import 'antd/dist/antd.css';
import './index.css';
import {ColumnsType} from "antd/es/table";
import {Button, Input, Space, Table} from 'antd';
import {SearchOutlined} from "@ant-design/icons";
import TableSupplierForm from 'components/undersupply/supplier/tableSupplier'
// @ts-ignore
import Highlighter from 'react-highlight-words';
import {useFetch} from "../../../../hooks";
import {UNDERSUPPLY_TABLE_CONTENT} from "../../../../modules/endpoints";
import {useDispatch, useSelector} from "react-redux";
import {undersupplyActions} from "../../../../redux/actions";
import {AppStateType} from 'redux/store'

interface tableContentType {
    key: number;
    orderDate: string;
    orderNumber: string;
    shop: string;
    ttnNumber: string;
    receiptDatePlan: string;
    receiptDateFact: string;
    name: string;
    code: number;
    manufacturer: string;
    quantity: number;
    sum: number;
}

function TableSupplierContainer(props: any) {

    let searchInput: any;

    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');

    const dispatch = useDispatch()
    const tableContent = useSelector((state: AppStateType) => state.undersupply.tableContent)

    useEffect(() => {
        dispatch(undersupplyActions.getTableContent())
    }, [])

    const getColumnSearchProps = (dataIndex: React.ReactText) => ({
        // @ts-ignore
        filterDropdown: ({setSelectedKeys, selectedKeys, confirm, clearFilters}) => (
            <div style={{padding: 8}}>
                <Input
                    ref={node => {
                        searchInput = node;
                    }}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
                    style={{width: 188, marginBottom: 8, display: 'block'}}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
                        icon={<SearchOutlined/>}
                        size="small"
                        style={{width: 90}}
                    >
                        Search
                    </Button>
                    <Button onClick={() => handleReset(clearFilters)} size="small" style={{width: 90}}>
                        Reset
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: any) => <SearchOutlined style={{color: filtered ? '#1890ff' : undefined}}/>,
        onFilter: (value: any, record: any) =>
            record[dataIndex]
                ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
                : '',
        onFilterDropdownVisibleChange: (visible: any) => {
            if (visible) {
                setTimeout(() => searchInput.select(), 100);
            }
        },
        render: (text: { toString: () => any; }) =>
            searchedColumn === dataIndex ? (
                <Highlighter
                    highlightStyle={{backgroundColor: '#ffc069', padding: 0}}
                    searchWords={[searchText]}
                    autoEscape
                    textToHighlight={text ? text.toString() : ''}
                />
            ) : (
                text
            ),
    });

    const handleSearch = (selectedKeys: any[], confirm: () => void, dataIndex: any) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };

    const handleReset = (clearFilters: () => void) => {
        clearFilters();
        setSearchText('');
    }

    const handleActionOnClick = (row: any, type: string) => {
        // props.setBatchParameters(row.orderNumber, row.orderDate, row.code, 'undersupply', row.receiptDatePlan + ' 00:00:00', '01.01.0001 00:00:00', '01.01.0001 00:00:00');
        // props.setActionType(type);
        // props.setActionVisible(true);
        // props.getRowProps(row);
    }

    const columns: ColumnsType<tableContentType> = [
        {
            title: 'Заказ',
            children: [
                {
                    title: 'Дата',
                    width: 100,
                    dataIndex: 'orderDate',
                    key: 'orderDate',
                    align: 'left',
                    ...getColumnSearchProps('orderDate'),
                },
                {
                    title: 'Номер',
                    width: 100,
                    dataIndex: 'orderNumber',
                    key: 'orderNumber',
                    align: 'left',
                    ...getColumnSearchProps('orderNumber'),
                },
                {
                    title: 'Магазин',
                    dataIndex: 'shop',
                    key: 'shop',
                    width: 100,
                    align: 'left',
                    ...getColumnSearchProps('shop'),
                }
            ]
        }
        ,
        {
            title: 'Номер ТТН',
            dataIndex: 'ttnNumber',
            key: 'ttnNumber',
            width: 120,
            align: 'left',
            ...getColumnSearchProps('ttnNumber'),
        },
        {
            title: 'Дата поступления',
            children: [
                {
                    title: 'План',
                    dataIndex: 'receiptDatePlan',
                    key: 'receiptDatePlan',
                    width: 70,
                    align: 'left',
                },
                {
                    title: 'Факт',
                    dataIndex: 'receiptDateFact',
                    key: 'receiptDateFact',
                    width: 70,
                    align: 'left'
                }]
        },
        {
            title: 'Номенклатура',
            children: [
                {
                    title: 'Код',
                    dataIndex: 'code',
                    key: 'code',
                    width: 50,
                    align: 'left',
                    sorter: (a, b) => a.code - b.code,
                    ...getColumnSearchProps('code'),
                },
                {
                    title: 'Наименование',
                    dataIndex: 'name',
                    key: 'name',
                    width: 250,
                    align: 'left',
                    // @ts-ignore
                    sorter: (a, b) => a.name - b.name,
                    ...getColumnSearchProps('name'),
                },
                {
                    title: 'Производитель',
                    dataIndex: 'manufacturer',
                    key: 'manufacturer',
                    width: 150,
                    align: 'left',
                    ...getColumnSearchProps('manufacturer'),
                }]
        },
        {
            title: 'Остаток',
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
                }]
        },
        {
            title: 'Действие',
            children: [
                {
                    //title: 'Подтвердить',
                    key: 'accept',
                    fixed: 'right',
                    width: 100, align: 'center',
                    render: (row) => <a onClick={() => {handleActionOnClick(row, 'accept')}
                    }>Подтвердить</a>
                },
                {
                    //title: 'Оспорить',
                    key: 'reject',
                    fixed: 'right',
                    width: 100,
                    align: 'center',
                    render: (row) => <a onClick={() => {handleActionOnClick(row, 'reject')}
                    }>Оспорить</a>
                },
                {
                    //title: 'Выяснение причин',
                    key: 'investigation',
                    fixed: 'right',
                    width: 150,
                    align: 'center',
                    render: (row) => <a onClick={() => {handleActionOnClick(row, 'investigation')}
                    }>Выяснение причин</a>
                }
            ]
        }];

    return (
        <TableSupplierForm
            tableContent={tableContent}/>
    );
}

export default TableSupplierContainer;



