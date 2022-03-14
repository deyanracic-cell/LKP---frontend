import React from 'react'
import './styles.css'
import { IRegister, IRegistersProps } from 'types/invoice'
import { ConfigProvider, Table, Typography } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'

const { Text,  } = Typography;
export const Register: React.FC<IRegistersProps> = (props: IRegistersProps) => {
    
    function getColumns() {
        const commonColumns = [
            {
                title: '№ Реестра',
                dataIndex: 'number',
                key: 'number',
                align: 'left',
            },
            {
                title: 'Дата', 
                dataIndex: 'date',
                key: 'date',
                align: 'left',
            },
            {
                title: 'Статус',
                dataIndex: 'status',
                key: 'status',
                align: 'left',
            },
            {
                title: 'Отработано',
                dataIndex: 'completed',
                key: 'completed',
                align: 'left',
                render: (completed: number, record: IRegister) => {
                    return <span>{completed} из {record.numberDocuments}</span>
                }
            },
            {
                title: 'Готовность',
                dataIndex: 'percentReady',
                key: 'percentReady',
                align: 'left',
            },
            {
                title: 'Ошибки',
                dataIndex: 'errors',
                key: 'errors',
                align: 'left',
                render: (errors: boolean, record: IRegister) => {
                    return errors ? <Text type="danger">Да</Text> : '' 
                }
            }
        ]

        return commonColumns
    }
    
    const columns = getColumns()
    

    function getHeightScroll() {
        let divCom= document.getElementsByClassName('registers')[0]
        let yDivComm = 0 
        let tHeaderBottom = 0
        if(divCom){
            let tHeader = divCom.getElementsByClassName("ant-table-thead")[0]
            if (tHeader) {
                tHeaderBottom = tHeader.getBoundingClientRect().height
            }
            yDivComm = divCom.getBoundingClientRect().height  
        }
        return yDivComm-tHeaderBottom-16
    } 
    return (
        <ConfigProvider locale={ruRU}>
            <Table
                //@ts-ignore
                columns={columns}
                dataSource={props.registers}
                loading={props.loading}
                bordered
                size={"small"}
                pagination={false}
                scroll={{ y: getHeightScroll()}} 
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
