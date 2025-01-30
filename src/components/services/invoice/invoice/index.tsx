/* eslint-disable */

import React from "react"
import "./styles.css"
import { Tooltip } from "antd/lib"
import { IInvoiceProps } from "types/invoice"
import { Spin, Table } from "antd"
import { invoiceApi } from "api/invoice/api"
import { ReactComponent as PrintIcon } from "../../../../icons/print-icon.svg"
import { ReactComponent as CloseIcon } from "../../../../icons/modal-close-icon.svg"

export const Invoice: React.FC<IInvoiceProps> = (props: IInvoiceProps) => {
    const columns = [
        {
            title: <p className="Invoice__tableTitle">№</p>,
            dataIndex: "line",
            width: 25,
            align: "center",
        },
        {
            width: 104,
            title: <p className="Invoice__tableTitle">Номенклатура</p>,
            dataIndex: "productName",
            align: "center",
            ellipsis: true,
        },
        {
            title: <p className="Invoice__tableTitle">Кол-во</p>,
            dataIndex: "amount",
            width: 50,
            align: "center",
        },
        {
            title: <p className="Invoice__tableTitle">ЕИ</p>,
            dataIndex: "unit",
            align: "center",
            width: 33,
        },
        {
            title: <p className="Invoice__tableTitle">Цена</p>,
            dataIndex: "price",
            align: "center",
            width: 60,
        },
        {
            title: <p className="Invoice__tableTitle">Сумма</p>,
            dataIndex: "sum",
            width: 70,
            align: "center",
        },
    ]
    const { data: invoice, isFetching: loading } =
        invoiceApi.endpoints.getInvoice.useQuery(props.invoiceId, {
            skip: !props.visible || props.invoiceId === "",
        })

    return (
        <div id={props.divId} className="invoice-data Invoice">
            <Spin size="large" spinning={loading}>
                <div className="div-before">
                    <div className="Invoice__header">
                        <div className="Invoice__containerTitle">
                            <h4 className="Invoice__headerTitle">
                                Товарная накладная
                            </h4>
                            {invoice && (
                                <Tooltip title="Счет Фактура">
                                    <button
                                        type="button"
                                        className="Invoice__headerPrint"
                                        onClick={() => {
                                            return props.excelInvoice(
                                                invoice.id,
                                                invoice.supplierInvoiceNumber
                                            )
                                        }}
                                    >
                                        <PrintIcon />
                                    </button>
                                </Tooltip>
                            )}
                        </div>
                        <button
                            type="button"
                            className="Invoice__headerClose"
                            onClick={() => {
                                return props.closeInvoiceData()
                            }}
                        >
                            <CloseIcon />
                        </button>
                    </div>
                    {/* <Row align="middle" className="header-ttn" justify="center">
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
                    </Row> */}
                    <div className="Invoice__main">
                        <div className="Invoice__line">
                            <p className="Invoice__subtitleText">Номер</p>
                            <p className="Invoice__valueText">
                                {invoice?.supplierInvoiceNumber}
                            </p>
                        </div>
                        <div className="Invoice__lineHr" />
                        <div className="Invoice__line">
                            <p className="Invoice__subtitleText">Дата</p>
                            <p className="Invoice__valueText">
                                {invoice?.supplierInvoiceDate}
                            </p>
                        </div>
                        <div className="Invoice__lineHr" />
                        <div className="Invoice__line">
                            <p className="Invoice__subtitleText">Сумма</p>
                            <p className="Invoice__valueText">
                                {invoice?.supplierInvoiceSum}
                            </p>
                        </div>
                        <div className="Invoice__lineHr" />
                        <div className="Invoice__line">
                            <p className="Invoice__subtitleText">Сумма НДС</p>
                            <p className="Invoice__valueText">
                                {invoice?.supplierInvoiceVatAmount}
                            </p>
                        </div>
                        <div className="Invoice__lineHr" />
                        <div className="Invoice__line">
                            <p className="Invoice__subtitleText">Организация</p>
                            <p className="Invoice__valueText">
                                {invoice?.firm}
                            </p>
                        </div>
                        <div className="Invoice__lineHr" />
                        <div className="Invoice__line">
                            <p className="Invoice__subtitleText">Склад</p>
                            <p className="Invoice__valueText">
                                {invoice?.storage}
                            </p>
                        </div>
                        <div className="Invoice__lineHr" />
                        <div className="Invoice__line">
                            <p className="Invoice__subtitleText">
                                Категория ошибки
                            </p>
                            <p className="Invoice__valueText Invoice__valueText__error">
                                {invoice?.errors}
                            </p>
                        </div>
                    </div>
                    {/* <Row align="middle">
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
                    </Row> */}
                    {/* <Row>
                        <Col span={12}>
                            <Text strong>Организация</Text>
                        </Col>
                        <Col span={12}>
                            <Text strong>Склад</Text>
                        </Col>
                        <Col span={12}>{invoice?.firm}</Col>
                        <Col span={12}>{invoice?.storage}</Col>
                    </Row> */}
                    {/* <Row>
                        <Col span={24}>
                            <Text strong>Категория ошибки</Text>
                        </Col>
                        <Col span={24}>
                            <Text type="danger">{invoice?.errors}</Text>
                        </Col>
                    </Row> */}
                </div>

                <Table
                    className="Invoice__table"
                    // @ts-ignore
                    columns={columns}
                    id={`${props.divId}table`}
                    dataSource={invoice?.items}
                    bordered
                    size="small"
                    pagination={false}
                    // scroll={{ y: props.scroll }}
                    scroll={{ y: 150 }}
                    rowClassName="Invoice__tableRow"
                    rowKey="line"
                />
                <div className="Invoice__footer">
                    <div className="Invoice__line">
                        <p className="Invoice__subtitleText">Сумма документа</p>
                        <p className="Invoice__valueText Invoice__valueText_bold">
                            {invoice?.sum}
                        </p>
                    </div>
                    <div className="Invoice__lineHr" />
                    <div className="Invoice__line">
                        <p className="Invoice__subtitleText">
                            Сумма НДС документа
                        </p>
                        <p className="Invoice__valueText Invoice__valueText_bold">
                            {invoice?.vatAmount}
                        </p>
                    </div>
                </div>
                {/* <Row className="div-after">
                    <Col span={10}>
                        <Text strong>Сумма документа</Text>
                    </Col>
                    <Col span={14}>{invoice?.sum}</Col>
                    <Col span={10}>
                        <Text strong>Сумма НДС документа</Text>
                    </Col>
                    <Col span={14}>{invoice?.vatAmount}</Col>
                </Row> */}
            </Spin>
        </div>
    )
}
