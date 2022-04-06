import React from 'react'
import './styles.css'
import { IRegisterHeader, IRegistersProps } from 'types/invoice'
import { Button, Col, ConfigProvider, Row, Space, Table, Tooltip, Typography } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { getScrollPaginationTable } from 'modules/utils'
import { Collapse } from 'antd';
import { PlusCircleOutlined } from '@ant-design/icons'

const { Panel } = Collapse;

const { Text,  } = Typography;
export const Register: React.FC<IRegistersProps> = (props: IRegistersProps) => {
    
    function getColumns() {
        const commonColumns = [
            {
                title: '№ Реестра',
                dataIndex: 'number',
                key: 'number',
                align: 'left',
                sorter: (a:any, b:any) => a.number.localeCompare(b.number),
            },
            {
                title: 'Дата', 
                dataIndex: 'date',
                key: 'date',
                align: 'left',
                sorter: (a:any, b:any) => a.date.localeCompare(b.date),
            },
            {
                title: 'Статус',
                dataIndex: 'status',
                key: 'status',
                align: 'left',
                sorter: (a:any, b:any) => a.status.localeCompare(b.status),
            },
            {
                title: 'Отработано',
                dataIndex: 'completed',
                key: 'completed',
                align: 'right',
                render: (completed: number, record: IRegisterHeader) => {
                    return <span>{completed} из {record.numberDocuments}</span>
                }
            },
            {
                title: 'Готовность',
                dataIndex: 'percentReady',
                key: 'percentReady',
                align: 'right',
            },
            {
                title: 'Ошибки',
                dataIndex: 'errors',
                key: 'errors',
                align: 'left',
                render: (errors: boolean, record: IRegisterHeader) => {
                    return errors ? <Text type="danger">Да</Text> : '' 
                }
            },
            {
                title: 'Редактировать УБРАТЬ',
                dataIndex: 'editable',
                key: 'editable',
                align: 'left',
                render: (editable: boolean, record: IRegisterHeader) => {
                    return editable ? <Text type="danger">Да</Text> : '' 
                }
            }
        ]

        return commonColumns
    }
    
    const columns = getColumns()    

    return (
        <Collapse defaultActiveKey={['1']} ghost>
            <Panel header={<Space>СПИСОК РЕЕСТРОВ
                <Tooltip title="Сформировать реестр">
                <Button className="green-plus" type="link"
                    icon={<PlusCircleOutlined />}
                    onClick={(event)=>{
                        // If you don't want click extra trigger collapse, you can prevent this:
                        event.stopPropagation();
                        props.createRegister()}
                    }></Button>
                    </Tooltip>
                </Space>} key="1"
                >
                <ConfigProvider locale={ruRU}>
                    <Table
                        //@ts-ignore
                        columns={columns}
                        id="register-list"
                        dataSource={props.registers}
                        loading={props.loading}
                        bordered
                        size={"small"}
                        pagination={false}
                        scroll={{ y: getScrollPaginationTable('registers', 'register-list').scroll}} 
                        onRow={(record, rowIndex) => {
                            return {
                            onClick: event => {props.rowOnClick(record, rowIndex as number)}, // click row
                            }
                        }}
                        rowClassName={(record, index) =>
                            record.key  ===  props.selectedRowKey ? 'ant-table-row-selected' : ''
                        }
                        // summary={pageData => (
                        //     <Table.Summary fixed='bottom'>
                        //     <Table.Summary.Row>
                        //         <Table.Summary.Cell index={0} colSpan={4}>
                        //         </Table.Summary.Cell>
                        //         <Table.Summary.Cell index={0} colSpan={2} >
                        //             <Row justify="end" align="middle">
                        //                 <Col>
                        //                     <Button onClick={props.createRegister} className="green">Сформировать реестр</Button>
                        //                 </Col>
                        //             </Row>
                        //         </Table.Summary.Cell>
                        //     </Table.Summary.Row>
                        //     </Table.Summary>
                        // )}

                        // sticky={true}
                    />
                </ConfigProvider>
            </Panel>
        </Collapse>
    )
}
