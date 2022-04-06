import React from 'react'
import './styles.css'
import { IInvoiceProps } from 'types/invoice'
import { Button, Col, ConfigProvider, InputNumber, Row, Space, Spin, Table, Typography } from 'antd';
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { CloseOutlined } from '@ant-design/icons'

const { Text } = Typography;
export const Invoice: React.FC<IInvoiceProps> = (props: IInvoiceProps) => {
    const columns = [
        {
            title: '№',
            dataIndex: 'line',
            width: 40,
            key: 'line',
            align: 'left',
        },
        {
            title: 'Номенклатура',
            dataIndex: 'productName',
            key: 'productName',
            align: 'left',
            ellipsis: true,
        },
        {
            title: 'Кол-во',
            dataIndex: 'amount',
            key: 'amount',
            width: 70,
            align: 'right',
        },
        {
            title: 'ЕИ',
            dataIndex: 'unit',
            key: 'unit',
            align: 'right',
            width: 40,
        },
        {
            title: 'Цена',
            dataIndex: 'price',
            key: 'price',
            align: 'right',
            width: 70,
        },
    ]

    function getHeightScroll() {
        let divCom= document.getElementById(props.divId)
        let yDivComm = 0 
        let yDivBefore = 0 
        let yDivAfter = 0 
        let tHeaderBottom = 0
        if(divCom){
            let tHeader = divCom.getElementsByClassName("ant-table-thead")[0]
            if (tHeader) {
                tHeaderBottom = tHeader.getBoundingClientRect().height
            }
            yDivComm = divCom.getBoundingClientRect().height  
            let divBefore= divCom.getElementsByClassName('div-before')[0]
            if (divBefore)
                yDivBefore= divBefore.getBoundingClientRect().height 
            
            let divAfter= divCom.getElementsByClassName('div-after')[0]
            if (divAfter){
                yDivAfter= divAfter.getBoundingClientRect().height 
            }
        }
        return yDivComm-yDivBefore-tHeaderBottom-yDivAfter-10
    } 

    return (
        <div id={props.divId} className="invoice-data">
            <Spin size="large" spinning={props.loading}>
            <div className="div-before">
                <Row className='header-ttn'> <Space>ТОВАРНАЯ НАКЛАДНАЯ 
                        <Button 
                            className="close-button"
                            icon={<CloseOutlined />}
                            ghost={true}
                            onClick={()=> props.closeInvoiceData()}
                        /> </Space></Row>
                <Row align="middle">
                    <Col span={4}><Text strong>Номер</Text></Col>
                    <Col span={8}><InputNumber value={props.invoice?.supplierInvoiceNumber} readOnly={true} /></Col>
                    <Col span={4}><Text strong>Дата</Text></Col>
                    <Col span={8}><InputNumber value={props.invoice?.supplierInvoiceDate} readOnly={true} /></Col>
                
                    <Col span={4}><Text strong>Сумма</Text></Col>
                    <Col span={8}><InputNumber style={{textAlign: 'right'}} value={props.invoice?.supplierInvoiceSum} readOnly={true} /></Col>
                    <Col span={4}><Text strong>Сумма <br/> НДС</Text></Col>
                    <Col span={8}><InputNumber value={props.invoice?.supplierInvoiceVatAmount} readOnly={true} /></Col>
                </Row>
                <hr/>
                <Row>
                    <Col span={12}><Text strong>Организация</Text></Col>
                    <Col span={12}><Text strong>Склад</Text></Col>
                    <Col span={12}>{props.invoice?.firm}</Col>
                    <Col span={12}>{props.invoice?.storage}</Col>
                </Row>
                <Row>
                    <Col span={24}><Text strong>Категория ошибки</Text></Col>
                    <Col span={24}><Text type="danger">{props.invoice?.errors}</Text></Col>
                </Row>
            </div>

            
            <ConfigProvider locale={ruRU}>
                <Table
                    //@ts-ignore
                    columns={columns}
                    dataSource={props.invoice?.items}
                    bordered
                    size={"small"}
                    pagination={false}
                    scroll={{ y: getHeightScroll()}} 
                />
            </ConfigProvider>
            <Row className="div-after">
                <Col span={10}><Text strong>Сумма документа</Text></Col>
                <Col span={14}>{props.invoice?.sum}</Col>
                <Col span={10}><Text strong>Сумма НДС документа</Text></Col>
                <Col span={14}>{props.invoice?.vatAmount}</Col>
            </Row>
            </Spin>
        </div>
    )
}
