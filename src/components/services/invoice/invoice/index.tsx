/* eslint-disable */

import React from "react"
import "./styles.css"
import { IInvoiceProps } from "types/invoice"
import { Button, Col, InputNumber, Row, Spin, Table, Typography } from "antd"
import { CloseOutlined } from "@ant-design/icons"
import { invoiceApi } from "api/invoice/api"
import { ReactComponent as PrintIcon } from "icons/print.svg"

const { Text } = Typography
export const Invoice: React.FC<IInvoiceProps> = (props: IInvoiceProps) => {
    const columns = [
        {
            title: "№",
            dataIndex: "line",
            width: 40,
            align: "left",
        },
        {
            title: "Номенклатура",
            dataIndex: "productName",
            align: "left",
            ellipsis: true,
        },
        {
            title: "Кол-во",
            dataIndex: "amount",
            width: 70,
            align: "right",
        },
        {
            title: "ЕИ",
            dataIndex: "unit",
            align: "right",
            width: 40,
        },
        {
            title: "Цена",
            dataIndex: "price",
            align: "right",
            width: 70,
        },
        {
            title: "Сумма",
            dataIndex: "sum",
            width: 70,
            align: "right",
        },
    ]
    const { data: invoice, isFetching: loading } =
        invoiceApi.endpoints.getInvoice.useQuery(props.invoiceId, {
            skip: !props.visible || props.invoiceId === "",
        })

    return (
        <div id={props.divId} className="invoice-data">
            <Spin size="large" spinning={loading}>
                <div className="div-before">
                    <Row align="middle" className="header-ttn" justify="center">
                        <Col flex={"33px"}>
                            {invoice ? (
                                <Button
                                    className="close-button"
                                    title="Счет Фактура"
                                    icon={<PrintIcon />}
                                    ghost={true}
                                    onClick={() =>
                                        props.excelInvoice(
                                            invoice.id,
                                            invoice.supplierInvoiceNumber
                                        )
                                    }
                                />
                            ) : (
                                ""
                            )}
                        </Col>
                        <Col flex={"auto"} style={{ textAlign: "center" }}>
                            ТОВАРНАЯ НАКЛАДНАЯ
                        </Col>

                        <Col flex={"33px"}>
                            <Button
                                className="close-button"
                                icon={<CloseOutlined rev={undefined} />}
                                ghost={true}
                                onClick={() => props.closeInvoiceData()}
                            />
                        </Col>
                    </Row>
                    <Row align="middle">
                        <Col span={4}>
                            <Text strong>Номер</Text>
                        </Col>
                        <Col span={8}>
                            <InputNumber
                                value={invoice?.supplierInvoiceNumber}
                                readOnly={true}
                            />
                        </Col>
                        <Col span={4}>
                            <Text strong>Дата</Text>
                        </Col>
                        <Col span={8}>
                            <InputNumber
                                value={invoice?.supplierInvoiceDate}
                                readOnly={true}
                            />
                        </Col>

                        <Col span={4}>
                            <Text strong>Сумма</Text>
                        </Col>
                        <Col span={8}>
                            <InputNumber
                                style={{ textAlign: "right" }}
                                value={invoice?.supplierInvoiceSum}
                                readOnly={true}
                            />
                        </Col>
                        <Col span={4}>
                            <Text strong>
                                Сумма <br /> НДС
                            </Text>
                        </Col>
                        <Col span={8}>
                            <InputNumber
                                value={invoice?.supplierInvoiceVatAmount}
                                readOnly={true}
                            />
                        </Col>
                    </Row>
                    <hr />
                    <Row>
                        <Col span={12}>
                            <Text strong>Организация</Text>
                        </Col>
                        <Col span={12}>
                            <Text strong>Склад</Text>
                        </Col>
                        <Col span={12}>{invoice?.firm}</Col>
                        <Col span={12}>{invoice?.storage}</Col>
                    </Row>
                    <Row>
                        <Col span={24}>
                            <Text strong>Категория ошибки</Text>
                        </Col>
                        <Col span={24}>
                            <Text type="danger">{invoice?.errors}</Text>
                        </Col>
                    </Row>
                </div>

                <Table
                    //@ts-ignore
                    columns={columns}
                    id={props.divId + "table"}
                    dataSource={invoice?.items}
                    bordered
                    size={"small"}
                    pagination={false}
                    scroll={{ y: props.scroll }}
                    rowKey={"line"}
                />
                <Row className="div-after">
                    <Col span={10}>
                        <Text strong>Сумма документа</Text>
                    </Col>
                    <Col span={14}>{invoice?.sum}</Col>
                    <Col span={10}>
                        <Text strong>Сумма НДС документа</Text>
                    </Col>
                    <Col span={14}>{invoice?.vatAmount}</Col>
                </Row>
            </Spin>
        </div>
    )
}
