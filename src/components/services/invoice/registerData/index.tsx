import React from 'react'
import './styles.css'
import { IRegisterDataComponent } from 'types/invoice'
import { ConfigProvider, Table } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import moment from 'moment'

export const RegisterData: React.FC<IRegisterDataComponent> = (props: IRegisterDataComponent) => {
    
    function getColumns() {
        const commonColumns = [
            {
                title:'РЕЕСТР ПРИХОДНЫХ НАКЛАДНЫХ',
                className: 'title-register',
                children: [
                    {
                        title: '№ приходной',
                        dataIndex: 'invoiceNumber',
                        key: 'invoiceNumber',
                        align: 'left',
                    },
                    {
                        title: 'Дата приходной',
                        dataIndex: 'invoiceDate',
                        key: 'invoiceDate',
                        align: 'left',
                        render: (invoiceDate: string) => {
                            return moment(invoiceDate, moment.ISO_8601).format('DD.MM.YYYY') 
                        }
                    },
                    {
                        title: '№ накладной',
                        dataIndex: 'supplierInvoiceNumber',
                        key: 'supplierInvoiceNumber',
                        align: 'left',
                    }
                ]
            }
        ]

        return commonColumns
    }

    // function getHeightScroll() {
    //     let divCom= document.getElementById('register-data')
    //     let yDivComm = 0 
    //     let tHeaderBottom = 0
    //     if(divCom){
    //         let tHeader = divCom.getElementsByClassName("ant-table-thead")[0]
    //         if (tHeader) {
    //             tHeaderBottom = tHeader.getBoundingClientRect().height
    //         }
    //         yDivComm = divCom.getBoundingClientRect().height 
    //     }
    //     return yDivComm-tHeaderBottom
    // } 
    
    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                id="register-data"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.register ? props.register.items : []}
                bordered
                size={"small"}
                pagination={false}
                // scroll={{ x: 'max-content', }}
                sticky={true}
            />
        </ConfigProvider>
    )
}
