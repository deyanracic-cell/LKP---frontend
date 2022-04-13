import React from 'react'
import './styles.css'
import { IRegisterDataComponent, IRegisterItemsData } from 'types/invoice'
import { Button, Col, ConfigProvider, Popconfirm, Row, Space, Table } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import moment from 'moment'
import { ReactComponent as PrintIcon } from 'icons/print.svg'
import { ReactComponent as DeleteIcon } from 'icons/delete.svg'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import { InfoCircleOutlined, CloseOutlined } from '@ant-design/icons'

export const RegisterData: React.FC<IRegisterDataComponent> = (props: IRegisterDataComponent) => {
    
    function getColumns() {
        const commonColumns = [
            {
                title: <Space>{props.createRegister ? 'СОЗДАНИЕ РЕЕСТРА ПРИХОДНЫХ НАКЛАДНЫХ' : 'РЕЕСТР ПРИХОДНЫХ НАКЛАДНЫХ'}
                
                        <Popconfirm
                            title="Отменить изменения в реестре?"
                            okText="Да"
                            disabled={!props.createRegister && !props.editRegister}
                            cancelText="Отмена"
                            onConfirm={() => {
                                props.cancelRegisterClick()
                                props.closeRegisterData()
                            }}
                        >
                        <Button 
                            className="close-button"
                            icon={<CloseOutlined />}
                            ghost={true}
                            onClick={()=> !props.createRegister && !props.editRegister ? props.cancelRegisterClick() :  false}
                        /> 
                        </Popconfirm>               
                </Space>,
                className: 'title-register',
                children: [
                    {
                        title: '№ приходной',
                        dataIndex: 'invoiceNumber',
                        key: 'invoiceNumber',
                        align: 'left',                        
                        render: (invoiceNumber: string, record: IRegisterItemsData) => {
                            return <a
                            onClick={(event)=>{
                                // If you don't want click extra trigger collapse, you can prevent this:
                                event.stopPropagation();
                                props.showInvoiceInfo(record);
                            }
                            }><Space>{invoiceNumber} 
                            {<InfoCircleOutlined />}
                            </Space></a>
                        }                        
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
                        onCell: (record:IRegisterItemsData) => ({
                          colSpan: props.createRegister || props.editRegister ? 1: 2,
                        }),
                    },
                    {
                        title: '',
                        dataIndex: 'invoiceId',
                        key: 'invoiceId',
                        align: 'center',
                        width: 50,
                        onCell: (record:IRegisterItemsData) => ({
                          colSpan: props.createRegister || props.editRegister ? 1: 0,
                        }),
                        render: (invoiceId: string, record: IRegisterItemsData) => {
                            return <Popconfirm
                                title="Удалить документ из реестра?"
                                okText="Да"
                                cancelText="Отмена"
                                onConfirm={() => {
                                    props.rowDelClick(record)
                                }}
                            >
                                <Button 
                                    className="button-action"
                                    icon={<DeleteIcon />}
                                    ghost={true}
                                />
                            </Popconfirm>
                        }
                    }
                ]
            }
        ]

        return commonColumns
    }
    
    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                id="register-data"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.data}
                bordered
                size={"small"}
                pagination={false}
                rowKey="invoiceId"
                sticky={true}                
                rowClassName={(record, index) => record.errors ? 'error' : ''
                }
                summary={pageData => (
                    <Table.Summary fixed='bottom'>
                    <Table.Summary.Row>
                        <Table.Summary.Cell index={0} colSpan={4} >
                            <Row justify="start" align="middle">
                                <Col>
                                {props.createRegister ? 
                                <Space align="baseline">
                                    <Popconfirm
                                        title="Сохранить реестр приходных накладных?"
                                        okText="Да"
                                        cancelText="Отмена"
                                        onConfirm={() => {
                                            props.sendNewRegisterClick()
                                        }}
                                    >
                                        <Button 
                                            className="green"
                                        >
                                            <Space align="baseline">
                                                <ButtonOkWhiteIcon /> Отправить
                                            </Space>
                                        </Button>
                                    </Popconfirm>
                                    <Popconfirm
                                        title="Удалить несохраненные данные?"
                                        okText="Да"
                                        cancelText="Отмена"
                                        onConfirm={() => {
                                            props.cancelRegisterClick()
                                        }}
                                    >
                                        <Button 
                                            className="red"
                                        >
                                            <Space align="baseline">
                                                <ButtonCancelWhiteIcon /> Отмена
                                            </Space>
                                        </Button>
                                    </Popconfirm>
                                    <Popconfirm
                                        title="Сохранить и отправить на печать реестр приходных накладных?"
                                        okText="Да"
                                        cancelText="Отмена"
                                        onConfirm={() => {
                                            props.setNeedPrintAfterSave(true)
                                            props.sendNewRegisterClick()
                                        }}
                                    >
                                        <Button className="primary">
                                            <Space align="baseline">
                                                <PrintIcon /> Отправить и напечатать
                                            </Space>
                                        </Button>
                                    </Popconfirm>
                                </Space>
                                
                                :
                                    props.editRegister ?
                                    <Space align="baseline">
                                        <Popconfirm
                                            title="Сохранить реестр приходных накладных?"
                                            okText="Да"
                                            cancelText="Отмена"
                                            onConfirm={() => {
                                                props.sendChgRegisterClick()
                                            }}
                                        >
                                            <Button 
                                                className="green"
                                            >
                                                <Space align="baseline">
                                                    <ButtonOkWhiteIcon /> Сохранить
                                                </Space>
                                            </Button>
                                        </Popconfirm>
                                        <Button className="primary" 
                                            onClick={() => {
                                                props.printStateRegisterDataClick()
                                            }}
                                        >
                                            <Space align="baseline">
                                                <PrintIcon /> Напечатать
                                            </Space>
                                        </Button>
                                        <Popconfirm
                                            title="Отменить изменения в реестре?"
                                            okText="Да"
                                            cancelText="Отмена"
                                            onConfirm={() => {
                                                props.cancelChgRegisterClick()
                                            }}
                                        >
                                            <Button 
                                                className="red"
                                            >
                                                <Space align="baseline">
                                                    <ButtonCancelWhiteIcon /> Отмена
                                                </Space>
                                            </Button>
                                        </Popconfirm>
                                    </Space>
                                    :
                                        <Button className="primary" 
                                            onClick={() => {
                                                props.printStateRegisterDataClick()
                                            }}
                                        >
                                            <Space align="baseline">
                                                <PrintIcon /> Напечатать
                                            </Space>
                                        </Button>

                                }
                                </Col>
                            </Row>
                        </Table.Summary.Cell>
                    </Table.Summary.Row>
                    </Table.Summary>
                )}
            />
        </ConfigProvider>
    )
}
