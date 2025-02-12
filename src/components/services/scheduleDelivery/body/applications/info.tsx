/* eslint-disable */

import "../styles.css"
import { Button, Modal, Space, Table } from "antd"
import { IModalInfoApplicationProps } from "types"
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg"
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button_cancel_white.svg"
import React from "react"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { ReactComponent as ModalCloseIcon } from "../../../../../icons/cancel-icon.svg"

export const ModalInfoApplicationComponent: React.FC<
    IModalInfoApplicationProps
> = ({ setVisible, visible, modalInfoParams, applicationApproval }) => {
    const closeModal = () => {
        setVisible(false)
    }

    function getColumns() {
        const commonColumns = [
            {
                title: "",
                dataIndex: "name",
                align: "left",
                fixed: "left",
            },
            {
                title: "Формат магазина",
                dataIndex: "formats",
                align: "left",
                fixed: "left",
                width: 100,
            },
            {
                title: "Город",
                dataIndex: "cities",
                align: "left",
                fixed: "left",
                width: 80,
            },
            {
                title: "Магазин",
                dataIndex: "stores",
                align: "left",
                fixed: "left",
                width: 600,
            },
            {
                title: "Товарные группы",
                dataIndex: "waresGroups",
                align: "left",
                width: 200,
            },
            {
                title: <span>&deg;Т режим</span>,
                dataIndex: "tempMode",
                align: "left",
                width: 80,
            },
            {
                title: "Производитель",
                dataIndex: "producers",
                align: "left",
                width: 160,
            },
            {
                title: "Способ отправки",
                dataIndex: "sending",
                key: "sending",
                align: "left",
                width: 100,
            },
            {
                title: "Периодичность поставки",
                dataIndex: "periodicity",
                align: "left",
                width: 140,
            },
            {
                title: (
                    <span>
                        Дни поставки --{">"} <br /> Дней до заказа{" "}
                    </span>
                ),
                dataIndex: "deliveryDays",
                align: "left",
                width: 130,
            },
            {
                title: "Время заказа, до",
                dataIndex: "timeOrder",
                align: "left",
                width: 100,
            },
            {
                title: (
                    <span>
                        Выходные дни <br /> для заказа
                    </span>
                ),
                dataIndex: "weekendsOrder",
                align: "left",
                width: 120,
            },
        ]

        return commonColumns
    }

    const columns = getColumns()
    const { data, isFetching: loading } =
        scheduleDeliveryApi.endpoints.getApplicationInfo.useQuery(
            modalInfoParams.sdApplicationId,
            { skip: !visible }
        )

    return (
        <Modal
            className="modal ModalInfoApplicationComponent"
            width="calc(90vw)"
            centered
            keyboard={false}
            // bodyStyle={{ overflowY: "auto" }}
            styles={{ body: { overflowY: "auto" } }}
            maskClosable={false}
            getContainer={false}
            title={
                <Space size={1} direction="horizontal">
                    Заявка № {modalInfoParams.applicationNumber}{" "}
                    {modalInfoParams.statusTag}
                </Space>
            }
            open={visible}
            onCancel={closeModal}
            closeIcon={<ModalCloseIcon />}
            footer={
                modalInfoParams.needApprovalSupplier ? (
                    <Space>
                        <Button
                            className="red"
                            onClick={() => applicationApproval(false)}
                        >
                            <Space>
                                <ButtonCancelWhiteIcon />
                                Отклонить
                            </Space>
                        </Button>

                        <Button
                            className="green"
                            onClick={() => applicationApproval(true)}
                        >
                            <Space>
                                <ButtonOkWhiteIcon />
                                Согласовать
                            </Space>
                        </Button>
                    </Space>
                ) : (
                    ""
                )
            }
        >
            <Table
                // @ts-ignore
                columns={columns}
                className="info-application-table"
                dataSource={data}
                loading={loading}
                bordered
                size="small"
                pagination={false}
                scroll={{ x: "max-content" }}
                rowClassName={(record, index) =>
                    `info-application-tr ${
                        index % 2 === 0 ? "table-row-light" : "table-row-dark"
                    }`
                }
                sticky
            />
        </Modal>
    )
}
