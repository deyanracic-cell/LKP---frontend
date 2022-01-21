import 'antd/dist/antd.css'
import '../styles.css'
import { Button, ConfigProvider, DatePicker, Form, Input, Modal, Select, Spin, Table, TimePicker} from 'antd'
import {  ModalChangeApplicationFormPropsType, ModalInfoApplicationPropsType } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import locale from 'antd/es/date-picker/locale/ru_RU'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { arrWeeksDay } from 'modules/weeksday'
import { Fragment, ReactNode } from 'react'
import React from 'react'

const { Option } = Select
const { TextArea } = Input
const weeksday = arrWeeksDay()

export default function ModalInfoApplicationContainer(props: ModalInfoApplicationPropsType) {
    const closeModal = ()  => {    
        props.setVisible(false)
        // props.setDefaultParameters()
    }
    
    function getColumns() {
        const commonColumns = [
            {
                title: 'Формат магазина',
                dataIndex: 'formats',
                key: 'formatsHtml',
                align: 'left',
                fixed: 'left',
            },
            {
                title: 'Город',
                dataIndex: 'cities',
                key: 'citiesHtml',
                align: 'left',
                fixed: 'left',
            },
            {
                title: 'Магазин',
                dataIndex: 'shops',
                key: 'shopsHtml',
                align: 'left',
                fixed: 'left',
            },
            {
                title: 'Товарная группа',
                dataIndex: 'waresGroups',
                key: 'waresGroups',
                align: 'left',
            },
            {
                title: 'Температурный режим',
                dataIndex: 'tempMode',
                key: 'tempMode',
                align: 'left',
                width: 130,
            },
            {
                title: 'Производитель',
                dataIndex: 'producers',
                key: 'producers',
                align: 'left',
                width: 160,
            },
            {
                title: 'Периодичность поставки',
                dataIndex: 'periodicity',
                key: 'periodicity',
                align: 'left',
                width: 140,
            },
            {
                title: 'Выходные дни для заказа',
                dataIndex: 'weekendsOrder',
                key: 'weekendsOrder',
                align: 'left',
                width: 110,
            },
            {
                title: 'Время заказа, до',
                dataIndex: 'timeOrder',
                key: 'timeOrder',
                align: 'left',
                width: 100,
            },
            {
                title: 'Способ отправки',
                dataIndex: 'sending',
                key: 'sending',
                align: 'left',
                width: 100,
            },
            {
                title: <span>Дни <br/> поставки</span>,
                dataIndex: 'dayDelivery',
                key: 'dayDelivery',
                align: 'left',
                width: 110,
            },
            {
                title: 'Выходные дни для отгрузки',
                dataIndex: 'weekendsDelivery',
                key: 'weekendsDelivery',
                align: 'left',
                width: 110,
            }
        ]

        return commonColumns
    }
    
    const columns = getColumns()

    return (
        <Modal
            className="modal"
            width="calc(90vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title={props.title}
            visible={props.visible}
            onCancel={closeModal}
            footer={
                <div>
                    {/* <Button className="red"
                        onClick={closeModal}
                    ><ButtonCancelWhiteIcon /><span style={{verticalAlign: "text-bottom", marginLeft:"10px"}}>Отмена</span></Button>
                    <Button className="primary" disabled={!props.formChange}
                        onClick={ props.applyParameters}
                    ><ButtonOkWhiteIcon /><span style={{verticalAlign: "text-bottom", marginLeft:"10px"}}>Сохранить</span></Button>
                    <Button className="green" disabled={!props.formChange}
                        onClick={props.applyParameters}
                    ><ButtonOkWhiteIcon /><span style={{verticalAlign: "text-bottom", marginLeft:"10px"}}>Сохранить и Отправить</span></Button> */}
                </div>}
        >
        <ConfigProvider locale={ruRU}>
            <Table
                // id="schedule-conditions-table"
                // loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.info}
                bordered
                // size={"small"}
                pagination={false}
                // scroll={{ x: 'max-content', y: props.scroll }} 
                rowClassName={(record, index) =>
                    index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                }
            />
        </ConfigProvider>
            
        </Modal>
    )
}
