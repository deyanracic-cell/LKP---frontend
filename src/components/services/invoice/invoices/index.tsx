import React from 'react'
import './styles.css'
import { IInvoice, IInvoicesProps } from 'types/invoice'
import { ConfigProvider, Spin, Table, Tag } from 'antd';
import ruRU from 'antd/lib/locale-provider/ru_RU'

export const Invoices: React.FC<IInvoicesProps> = (props: IInvoicesProps) => {
    function noWrapTitle(title: string){
        return <span style={{whiteSpace: "nowrap"}}>{title}</span>
    }
    const filterSearch = (input:any, record:any) => {
        return record.value.indexOf(input) > -1
    }
    const filterList = (arrayValues: string[]) => {
        return !props.invoicesFilters.loading && arrayValues ? 
                    arrayValues.map((t) => ({text: t, value: t})) : 
                    [{text:<Spin size="small" spinning={true}></Spin>}]
    }

    function getColumns() {


        const commonColumns = [
            {
                title: noWrapTitle('Дата'),
                dataIndex: 'date',
                key: 'date',
                align: 'left',
                className: 'min-width',
                sorter:  true,
            },
            {
                title: noWrapTitle('Дата ТТН'),
                dataIndex: 'supplierInvoiceDate',
                key: 'supplierInvoiceDate',
                align: 'left',
                className: 'min-width',
                sorter:  true,
            },
            {
                title: noWrapTitle('Номер'),
                dataIndex: 'number',
                key: 'number',
                align: 'left',
                className: 'min-width',
                sorter:  true,
            },
            {
                title: noWrapTitle('Номер ТТН'),
                dataIndex: 'supplierInvoiceNumber',
                key: 'supplierInvoiceNumber',
                align: 'left',
                className: 'min-width',
                sorter:  true,
            },
            {
                title: noWrapTitle('Организация'),
                dataIndex: 'firm',
                key: 'firm',
                align: 'left',
                className: 'min-width',
                sorter:  true,
                filters: filterList(props.invoicesFilters.firms),
                filterSearch:(input:any, record:any) =>filterSearch(input, record),
            },
            {
                title: noWrapTitle('Город'),
                dataIndex: 'city',
                key: 'city',
                align: 'left',
                className: 'min-width',
                sorter:  true,
                filters: filterList(props.invoicesFilters.cities),
                filterSearch:(input:any, record:any) =>filterSearch(input, record),
            },
            {
                title: noWrapTitle('Формат'),
                dataIndex: 'storeFormat',
                key: 'storeFormat',
                align: 'left',
                className: 'min-width',
                sorter:  true,
                filters: filterList(props.invoicesFilters.storeFormats),
                filterSearch:(input:any, record:any) =>filterSearch(input, record),
            },
            {
                title: noWrapTitle('Магазин'),
                dataIndex: 'store',
                key: 'store',
                align: 'left',
                className: 'min-width',
                sorter:  true,
                filters: filterList(props.invoicesFilters.stores),
                filterSearch:(input:any, record:any) =>filterSearch(input, record),

            },
            {
                title: noWrapTitle('Склад'),
                dataIndex: 'storage',
                key: 'storage',
                align: 'left',
                className: 'min-width',
                sorter:  true,
                filters: filterList(props.invoicesFilters.storages),
                filterSearch:(input:any, record:any) =>filterSearch(input, record),
            },
            {
                title: noWrapTitle('Сумма'),
                dataIndex: 'sum',
                key: 'sum',
                align: 'left',
                className: 'min-width',
            },
            {
                title: noWrapTitle('Сумма НДС'),
                dataIndex: 'vatAmount',
                key: 'vatAmount',
                align: 'left',
                className: 'min-width',
            },
            {
                title: noWrapTitle('Сумма ТТН'),
                dataIndex: 'supplierInvoiceSum',
                key: 'supplierInvoiceSum',
                align: 'left',
                className: 'min-width',
                render: (supplierInvoiceSum: number, record: IInvoice) => {
                    let key = "sum_ttn_"+record.id
                    let color = supplierInvoiceSum && supplierInvoiceSum !== record.sum ? 'error' : 'default'
                    return <Tag color={color} key={key}>{supplierInvoiceSum}</Tag>
                }
            },
            {
                title: noWrapTitle('НДС ТТН'),
                dataIndex: 'supplierInvoiceVatAmount',
                key: 'supplierInvoiceVatAmount',
                align: 'left',
                className: 'min-width',
                render: (supplierInvoiceVatAmount: number, record: IInvoice) => {
                    let key = "ndc_ttn_"+record.id
                    let color = supplierInvoiceVatAmount && supplierInvoiceVatAmount !== record.vatAmount ? 'error' : 'default'
                    return <Tag color={color} key={key}>{supplierInvoiceVatAmount}</Tag>
                }
            },
            {
                title: noWrapTitle('Категория ошибки'),
                dataIndex: 'errors',
                key: 'errors',
                align: 'left',
                className: 'min-width',
                filters: filterList(props.invoicesFilters.errors),
                filterSearch:(input:any, record:any) =>filterSearch(input, record),
            },
            {
                title: noWrapTitle('Статус'),
                dataIndex: 'status',
                key: 'status',
                align: 'left',
                className: 'min-width',
                sorter:  true,
                filters: filterList(props.invoicesFilters.statuses),
                filterSearch:(input:any, record:any) =>filterSearch(input, record),
            },
            {
                title: noWrapTitle('Номера ПП'),
                dataIndex: 'paymentOrders',
                key: 'paymentOrders',
                align: 'left',
                className: 'min-width',
            },
            {
                title: noWrapTitle('Плательщик'),
                dataIndex: 'payer',
                key: 'payer',
                align: 'left',
                className: 'min-width',
            },
        ]

        return commonColumns
    }
    
    const columns = getColumns()    

    // function getHeightScroll() {
    //     let divCom= document.getElementsByClassName('invoices')[0]
    //     let yDivComm = 0 
    //     // let yDivBefore = 0 
    //     let yDivAfter = 0 
    //     let tHeaderBottom = 0
    //     if(divCom){
    //         let tHeader = divCom.getElementsByClassName("ant-table-thead")[0]
    //         if (tHeader) {
    //             tHeaderBottom = tHeader.getBoundingClientRect().height
    //         }
    //         yDivComm = divCom.getBoundingClientRect().height  
    //         // let divBefore= divCom.getElementsByClassName('div-before')[0]
    //         // if (divBefore)
    //         //     yDivBefore= divBefore.getBoundingClientRect().height 
            
    //         let divAfter= divCom.getElementsByClassName('ant-table-pagination')[0]
    //         if (divAfter){
    //             yDivAfter= divAfter.getBoundingClientRect().height 
    //         }
    //     }
    //     return yDivComm-tHeaderBottom-yDivAfter-5 
    // } 
    
    return (
        <ConfigProvider locale={ruRU}>
            <Table
                id="invoice-table"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.invoices}
                bordered
                size={"small"}
                onChange={props.handleChange}
                pagination={{
                    position: ['bottomRight'],                    
                    showSizeChanger: true,
                    // onShowSizeChange: (_, pageSize) => {
                    //     setPageSize(pageSize)
                    // },
                    // responsive: true,
                    hideOnSinglePage: true,
                    size:"small",
                    total: props.totalPages,
                    // pageSize:pageSize,
                }}
                scroll={{ x: 'max-content', y: props.scroll}} 
                onRow={(record, rowIndex) => {
                    return {
                      onClick: event => {props.rowOnClick(record, rowIndex as number)}, // click row
                    }
                }}
                rowClassName={(record, index) =>
                    record.key  ===  props.selectedRowKey ? 'ant-table-row-selected' : ''
                }
                // sticky={true}
            />
        </ConfigProvider>
    )
}
