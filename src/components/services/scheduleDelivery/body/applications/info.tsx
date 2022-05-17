import 'antd/dist/antd.css'
import '../styles.css'
import { Button, ConfigProvider, Modal, Table } from 'antd'
import {
    IModalInfoApplicationProps,
    IScheduleTableApplicationInfo,
} from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import ruRU from 'antd/lib/locale-provider/ru_RU'

export const ModalInfoApplicationComponent: React.FC<
    IModalInfoApplicationProps
> = (props) => {
    const closeModal = () => {
        props.setVisible(false)
        // props.setDefaultParameters()
    }

    const sharedOnCell = (record: IScheduleTableApplicationInfo) => {
        if (record.isCommon) {
            return { colSpan: 0 }
        }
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
                width: 100,
                render: (
                    formats: JSX.Element,
                    record: IScheduleTableApplicationInfo
                ) => {
                    return record.isCommon ? (
                        <span style={{ textAlign: 'center' }}>
                            ОБЩИЕ УСЛОВИЯ ПОСТАВКИ
                        </span>
                    ) : (
                        formats
                    )
                },
                onCell: (record: IScheduleTableApplicationInfo) => ({
                    colSpan: record.isCommon ? 6 : 1,
                }),
            },
            {
                title: 'Город',
                dataIndex: 'cities',
                key: 'cities',
                align: 'left',
                // fixed: 'left',
                width: 80,
                onCell: sharedOnCell,
            },
            {
                title: 'Магазин',
                dataIndex: 'stores',
                key: 'stores',
                // className: 'min-width',
                align: 'left',
                // fixed: 'left',
                width: 600,
                onCell: sharedOnCell,
            },
            {
                title: 'Товарные группы',
                dataIndex: 'waresGroups',
                key: 'waresGroups',
                align: 'left',
                width: 200,
                onCell: sharedOnCell,
            },
            {
                title: <span>&deg;Т режим</span>,
                dataIndex: 'tempMode',
                key: 'tempMode',
                align: 'left',
                width: 80,
                onCell: sharedOnCell,
            },
            {
                title: 'Производитель',
                dataIndex: 'producers',
                key: 'producers',
                align: 'left',
                width: 160,
                onCell: sharedOnCell,
            },
            {
                title: 'Способ отправки',
                dataIndex: 'sending',
                key: 'sending',
                align: 'left',
                width: 100,
            },
            {
                title: 'Периодичность поставки',
                dataIndex: 'periodicity',
                key: 'periodicity',
                align: 'left',
                width: 140,
            },
            {
                title: (
                    <span>
                        Дни поставки --{'>'} <br /> Дней до заказа{' '}
                    </span>
                ),
                dataIndex: 'deliveryDays',
                key: 'deliveryDays',
                align: 'left',
                width: 130,
            },
            {
                title: 'Время заказа, до',
                dataIndex: 'timeOrder',
                key: 'timeOrder',
                align: 'left',
                width: 100,
            },
            {
                title: (
                    <span>
                        Выходные дни <br /> для заказа
                    </span>
                ),
                dataIndex: 'weekendsOrder',
                key: 'weekendsOrder',
                align: 'left',
                width: 120,
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Modal
            className="modal info-application"
            width="calc(90vw)"
            centered
            keyboard={false}
            bodyStyle={{ overflowY: 'auto' }}
            maskClosable={false}
            getContainer={false}
            title={props.title}
            visible={props.visible}
            onCancel={closeModal}
            footer={
                props.needApprovalSupplier ? (
                    <div>
                        <Button
                            className="red"
                            onClick={() => props.applicationApproval(false)}
                        >
                            <ButtonCancelWhiteIcon />
                            <span style={{ marginLeft: '10px' }}>
                                Отклонить
                            </span>
                        </Button>

                        <Button
                            className="green"
                            onClick={() => props.applicationApproval(true)}
                        >
                            <ButtonOkWhiteIcon />
                            <span style={{ marginLeft: '10px' }}>
                                Согласовать
                            </span>
                        </Button>
                    </div>
                ) : (
                    ''
                )
            }
        >
            <ConfigProvider locale={ruRU}>
                <Table
                    //@ts-ignore
                    columns={columns}
                    className="info-application-table"
                    dataSource={props.info}
                    loading={props.loading}
                    bordered
                    size={'small'}
                    pagination={false}
                    scroll={{ x: 'max-content' }}
                    rowClassName={(record, index) =>
                        index % 2 === 0 ? 'info-application-tr table-row-light' : 'info-application-tr table-row-dark'
                    }
                    sticky={true}
                />
            </ConfigProvider>
        </Modal>
    )
}
