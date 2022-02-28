import 'antd/dist/antd.css'
import '../styles.css'
import { Button, ConfigProvider, Modal, Table} from 'antd'
import { ModalInfoApplicationPropsType } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import ruRU from 'antd/lib/locale-provider/ru_RU'


export default function ModalInfoApplicationComponent(props: ModalInfoApplicationPropsType) {
    const closeModal = ()  => {    
        props.setVisible(false)
        // props.setDefaultParameters()
    }
    
    function getColumns() {
        const commonColumns = [
            {
                title: '',
                dataIndex: 'name',
                key: 'name',
                align: 'left',
                // fixed: 'left',
                // width: 100
            },
            {
                title: 'Формат магазина',
                dataIndex: 'formats',
                key: 'formats',
                align: 'left',
                // fixed: 'left',
                // width: 100
            },
            {
                title: 'Город',
                dataIndex: 'cities',
                key: 'cities',
                align: 'left',
                // fixed: 'left',
                // width: 80
            },
            {
                title: 'Магазин',
                dataIndex: 'shops',
                key: 'shops',
                align: 'left',
                // fixed: 'left',
                // width: 300
            },
            {
                title: 'Товарная группа',
                dataIndex: 'waresGroups',
                key: 'waresGroups',
                align: 'left',
                width: 200
            },
            {
                title: 'Температурный режим',
                dataIndex: 'tempMode',
                key: 'tempMode',
                align: 'left',
                // width: 130,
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
                // width: 140,
            },
            {
                title: 'Выходные дни для заказа',
                dataIndex: 'weekendsOrder',
                key: 'weekendsOrder',
                align: 'left',
                // width: 110,
            },
            {
                title: 'Время заказа, до',
                dataIndex: 'timeOrder',
                key: 'timeOrder',
                align: 'left',
                // width: 100,
            },
            {
                title: 'Способ отправки',
                dataIndex: 'sending',
                key: 'sending',
                align: 'left',
                // width: 100,
            },
            {
                title: <span>Кол-во дней <br/>до заказа</span>,
                dataIndex: 'orderDays',
                key: 'orderDays',
                align: 'left',
                // width: 110,
            },
            {
                title: <span>Дни <br/> поставки</span>,
                dataIndex: 'dayDelivery',
                key: 'dayDelivery',
                align: 'left',
                // width: 110,
            },
            {
                title: 'Выходные дни для отгрузки',
                dataIndex: 'weekendsDelivery',
                key: 'weekendsDelivery',
                align: 'left',
                // width: 110,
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
                props.needApprovalSupplier ? 
                <div>
                    <Button className="red"
                        onClick={() => props.applicationApproval(false)}
                    ><ButtonCancelWhiteIcon /><span style={{verticalAlign: "text-bottom", marginLeft:"10px"}}>Отклонить</span></Button>

                    <Button className="green"
                        onClick={() => props.applicationApproval(true)}
                    ><ButtonOkWhiteIcon /><span style={{verticalAlign: "text-bottom", marginLeft:"10px"}}>Согласовать</span></Button>
                </div>
                : ''    
            }
        >
        <ConfigProvider locale={ruRU}>
            <Table
                // id="schedule-conditions-table"
                // loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.info}
                loading={props.loading}
                bordered
                size={"small"}
                pagination={false}
                scroll={{ x: 'max-content'}} 
                rowClassName={(record, index) =>
                    index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                }
            />
        </ConfigProvider>
            
        </Modal>
    )
}
