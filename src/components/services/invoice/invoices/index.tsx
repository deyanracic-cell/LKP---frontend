import React, { useEffect, useState } from 'react'
import './styles.css'
import { IInvoice, IInvoicesProps } from 'types/invoice'
import { ConfigProvider, Table, Tag } from 'antd';
import ruRU from 'antd/lib/locale-provider/ru_RU'

export const Invoices: React.FC<IInvoicesProps> = (props: IInvoicesProps) => {
    
    function getColumns() {
        const commonColumns = [
            {
                title: 'Дата',
                dataIndex: 'date',
                key: 'date',
                align: 'left',
                className: 'min-width',
                sorter:  true,
            },
            {
                title: 'Дата ТТН',
                dataIndex: 'supplierInvoiceDate',
                key: 'supplierInvoiceDate',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Номер',
                dataIndex: 'number',
                key: 'number',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Номер ТТН',
                dataIndex: 'supplierInvoiceNumber',
                key: 'supplierInvoiceNumber',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Организация',
                dataIndex: 'firm',
                key: 'firm',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Город',
                dataIndex: 'city',
                key: 'city',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Формат',
                dataIndex: 'storeFormat',
                key: 'storeFormat',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Магазин',
                dataIndex: 'store',
                key: 'store',
                align: 'left',
                // minWidth: 120,
                className: 'min-width',
                // onHeaderCell: (column: any) => ({
                //   style: {width: column.minWidth},
                // }),

            },
            {
                title: 'Склад',
                dataIndex: 'storage',
                key: 'storage',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Сумма',
                dataIndex: 'sum',
                key: 'sum',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Сумма НДС',
                dataIndex: 'vatAmount',
                key: 'vatAmount',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Сумма ТТН',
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
                title: 'НДС ТТН',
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
                title: <span style={{whiteSpace: "nowrap"}}>Категория ошибки</span>,
                dataIndex: 'errors',
                key: 'errors',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Статус',
                dataIndex: 'status',
                key: 'status',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Номера ПП',
                dataIndex: 'paymentOrders',
                key: 'paymentOrders',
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
