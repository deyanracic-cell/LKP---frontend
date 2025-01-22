/* eslint-disable */

import React from "react"
import "./styles.css"
import { IRegisterDataComponent } from "types/invoice"
import { Button, Col, Popconfirm, Row, Space, Table } from "antd"
import dayjs from "dayjs"
import { ReactComponent as PrintIcon } from "icons/print.svg"
import { ReactComponent as DeleteIcon } from "icons/delete.svg"
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg"
import {
    InfoCircleOutlined,
    CloseOutlined,
    ReloadOutlined,
} from "@ant-design/icons"
import { IRegisterItemsData } from "api/invoice/types"

export const RegisterData: React.FC<IRegisterDataComponent> = (
    props: IRegisterDataComponent
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <Row align="middle">
                        <Col flex={"30px"}></Col>
                        <Col flex={"auto"}>
                            {props.createRegister
                                ? "СОЗДАНИЕ РЕЕСТРА ПРИХОДНЫХ НАКЛАДНЫХ"
                                : "РЕЕСТР ПРИХОДНЫХ НАКЛАДНЫХ"}
                        </Col>

                        <Col flex={"30px"}>
                            <Popconfirm
                                title="Отменить изменения в реестре?"
                                okText="Да"
                                disabled={
                                    !props.createRegister && !props.editRegister
                                }
                                cancelText="Отмена"
                                onConfirm={() => {
                                    props.cancelRegisterClick()
                                    props.closeRegisterData()
                                }}
                            >
                                <Button
                                    className="close-button"
                                    icon={<CloseOutlined rev={undefined} />}
                                    ghost={true}
                                    onClick={() =>
                                        !props.createRegister &&
                                        !props.editRegister
                                            ? props.cancelRegisterClick()
                                            : false
                                    }
                                />
                            </Popconfirm>
                        </Col>
                    </Row>
                ),
                className: "title-register",
                children: [
                    {
                        title: "№ приходной",
                        dataIndex: "invoiceNumber",
                        align: "left",
                        render: (
                            invoiceNumber: string,
                            record: IRegisterItemsData
                        ) => {
                            return (
                                <Button
                                    type="link"
                                    size="small"
                                    style={{ padding: 0 }}
                                    onClick={(event) => {
                                        // If you don't want click extra trigger collapse, you can prevent this:
                                        event.stopPropagation()
                                        props.showInvoiceInfo(record)
                                    }}
                                >
                                    <Space>
                                        {invoiceNumber}
                                        {<InfoCircleOutlined rev={undefined} />}
                                    </Space>
                                </Button>
                            )
                        },
                    },
                    {
                        title: "Дата приходной",
                        dataIndex: "invoiceDate",
                        align: "left",
                        render: (invoiceDate: string) => {
                            return dayjs(
                                invoiceDate,
                                "YYYY-MM-DDTHH:mm:ss"
                            ).format("DD.MM.YYYY")
                        },
                    },
                    {
                        title: "№ накладной",
                        dataIndex: "supplierInvoiceNumber",
                        align: "left",
                        onCell: (record: IRegisterItemsData) => ({
                            colSpan:
                                props.createRegister || props.editRegister
                                    ? 1
                                    : 2,
                        }),
                    },
                    {
                        title: "",
                        dataIndex: "invoiceId",
                        align: "center",
                        width: 50,
                        onCell: (record: IRegisterItemsData) => ({
                            colSpan:
                                props.createRegister || props.editRegister
                                    ? 1
                                    : 0,
                        }),
                        render: (
                            invoiceId: string,
                            record: IRegisterItemsData
                        ) => {
                            return (
                                <Popconfirm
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
                            )
                        },
                    },
                ],
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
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
            rowClassName={(record, index) => (record.errors ? "error" : "")}
            summary={(pageData) => (
                <Table.Summary fixed="bottom">
                    <Table.Summary.Row>
                        <Table.Summary.Cell index={0} colSpan={4}>
                            <Row justify="start" align="middle">
                                <Col>
                                    {props.createRegister ? (
                                        <Space align="baseline" size={2}>
                                            <Popconfirm
                                                title="Сохранить реестр приходных накладных?"
                                                okText="Да"
                                                cancelText="Отмена"
                                                onConfirm={() => {
                                                    props.sendNewRegisterClick()
                                                }}
                                            >
                                                <Button className="green">
                                                    <Space align="baseline">
                                                        <ButtonOkWhiteIcon />{" "}
                                                        Отправить
                                                    </Space>
                                                </Button>
                                            </Popconfirm>
                                            <Popconfirm
                                                title="Сохранить и отправить на печать реестр приходных накладных?"
                                                okText="Да"
                                                cancelText="Отмена"
                                                onConfirm={() => {
                                                    props.setNeedPrintAfterSave(
                                                        true
                                                    )
                                                    props.sendNewRegisterClick()
                                                }}
                                            >
                                                <Button className="primary">
                                                    <Space align="baseline">
                                                        <PrintIcon /> Отправить
                                                        и печатать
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
                                                <Button className="red">
                                                    <Space align="baseline">
                                                        <ReloadOutlined
                                                            rev={undefined}
                                                        />{" "}
                                                        Отменить
                                                    </Space>
                                                </Button>
                                            </Popconfirm>
                                        </Space>
                                    ) : props.editRegister ? (
                                        <Space align="baseline">
                                            <Popconfirm
                                                title="Сохранить реестр приходных накладных?"
                                                okText="Да"
                                                cancelText="Отмена"
                                                onConfirm={() => {
                                                    props.sendChgRegisterClick()
                                                }}
                                            >
                                                <Button className="green">
                                                    <Space align="baseline">
                                                        <ButtonOkWhiteIcon />{" "}
                                                        Сохранить
                                                    </Space>
                                                </Button>
                                            </Popconfirm>
                                            <Button
                                                className="primary"
                                                onClick={() => {
                                                    props.printStateRegisterDataClick()
                                                }}
                                            >
                                                <Space align="baseline">
                                                    <PrintIcon /> Печатать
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
                                                <Button className="red">
                                                    <Space align="baseline">
                                                        <ReloadOutlined
                                                            rev={undefined}
                                                        />{" "}
                                                        Отменить
                                                    </Space>
                                                </Button>
                                            </Popconfirm>
                                        </Space>
                                    ) : (
                                        <Button
                                            className="primary"
                                            onClick={() => {
                                                props.printStateRegisterDataClick()
                                            }}
                                        >
                                            <Space align="baseline">
                                                <PrintIcon /> Напечатать
                                            </Space>
                                        </Button>
                                    )}
                                </Col>
                            </Row>
                        </Table.Summary.Cell>
                    </Table.Summary.Row>
                </Table.Summary>
            )}
        />
    )
}
