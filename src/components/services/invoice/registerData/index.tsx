/* eslint-disable */

import React from "react"
import "./styles.css"
import { IRegisterDataComponent } from "types/invoice"
import { Col, Popconfirm, Row, Space, Table } from "antd"
import dayjs from "dayjs"
import { IRegisterItemsData } from "api/invoice/types"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ButtonActionIcon } from "components/ui/buttonActionIcon/buttonActionIcon"
import { ReactComponent as CloseIcon } from "../../../../icons/modal-close-icon.svg"
import { ReactComponent as InfoIcon } from "../../../../icons/info-icon.svg"
import { ReactComponent as CancelIcon } from "../../../../icons/cancel-icon.svg"

export const RegisterData: React.FC<IRegisterDataComponent> = (
    props: IRegisterDataComponent
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <div className="RegisterData__header">
                        <h4 className="RegisterData__headerTitle">
                            {props.createRegister
                                ? "Создание реестра приходных накладных"
                                : "Реестр приходных накладных"}
                        </h4>
                        <Popconfirm
                            title="Отменить изменения в реестре?"
                            okText="Да"
                            // disabled={
                            //     !props.createRegister && !props.editRegister
                            // }
                            cancelText="Отмена"
                            onConfirm={() => {
                                props.cancelRegisterClick()
                                props.closeRegisterData()
                            }}
                        >
                            <button
                                type="button"
                                className="RegisterData__headerClose"
                                // onClick={() => {
                                //     return !props.createRegister &&
                                //         !props.editRegister
                                //         ? props.cancelRegisterClick()
                                //         : false
                                // }}
                            >
                                <CloseIcon />
                            </button>
                        </Popconfirm>
                    </div>
                ),
                // title: (
                //     <Row align="middle">
                //         <Col flex={"30px"}></Col>
                //         <Col flex={"auto"}>
                //             {props.createRegister
                //                 ? "СОЗДАНИЕ РЕЕСТРА ПРИХОДНЫХ НАКЛАДНЫХ"
                //                 : "РЕЕСТР ПРИХОДНЫХ НАКЛАДНЫХ"}
                //         </Col>

                //         <Col flex={"30px"}>
                //             <Popconfirm
                //                 title="Отменить изменения в реестре?"
                //                 okText="Да"
                //                 disabled={
                //                     !props.createRegister && !props.editRegister
                //                 }
                //                 cancelText="Отмена"
                //                 onConfirm={() => {
                //                     props.cancelRegisterClick()
                //                     props.closeRegisterData()
                //                 }}
                //             >
                //                 <button
                //                     className="RegisterData__headerClose"
                //                     onClick={() =>
                //                         !props.createRegister &&
                //                         !props.editRegister
                //                             ? props.cancelRegisterClick()
                //                             : false
                //                     }
                //                 >
                //                     <CloseIcon />
                //                 </button>
                //                 {/* <Button
                //                     className="close-button"
                //                     icon={<CloseOutlined rev={undefined} />}
                //                     ghost={true}
                //                     onClick={() =>
                //                         !props.createRegister &&
                //                         !props.editRegister
                //                             ? props.cancelRegisterClick()
                //                             : false
                //                     }
                //                 /> */}
                //             </Popconfirm>
                //         </Col>
                //     </Row>
                // ),
                className: "RegisterData__titleRegister",
                children: [
                    {
                        // width: 120,
                        title: (
                            <p className="RegisterData__subtitleText">
                                № приходной
                            </p>
                        ),
                        dataIndex: "invoiceNumber",
                        align: "left",
                        render: (
                            invoiceNumber: string,
                            record: IRegisterItemsData
                        ) => {
                            return (
                                <button
                                    type="button"
                                    className="RegisterData__invoiceNumberBtn"
                                    onClick={(event) => {
                                        // If you don't want click extra trigger collapse, you can prevent this:
                                        event.stopPropagation()
                                        props.showInvoiceInfo(record)
                                    }}
                                >
                                    <p className="RegisterData__rowTableValue">
                                        {invoiceNumber}
                                    </p>
                                    <InfoIcon />
                                </button>
                            )
                        },
                    },
                    {
                        width: 75,
                        title: (
                            <p className="RegisterData__subtitleText">
                                Дата приходной
                            </p>
                        ),
                        dataIndex: "invoiceDate",
                        align: "left",
                        render: (invoiceDate: string) => {
                            return (
                                <p className="RegisterData__rowTableValue">
                                    {dayjs(
                                        invoiceDate,
                                        "YYYY-MM-DDTHH:mm:ss"
                                    ).format("DD.MM.YYYY")}
                                </p>
                            )
                        },
                    },
                    {
                        // width: 105,
                        title: (
                            <p className="RegisterData__subtitleText">
                                № накладной
                            </p>
                        ),
                        dataIndex: "supplierInvoiceNumber",
                        align: "left",
                        // onCell: () => {
                        //     return {
                        //         colSpan:
                        //             props.createRegister || props.editRegister
                        //                 ? 1
                        //                 : 2,
                        //     }
                        // },
                        render: (value: string, record: IRegisterItemsData) => {
                            return (
                                <div className="RegisterData__flexCell">
                                    <p className="RegisterData__rowTableValue">
                                        {value}
                                    </p>
                                    <Popconfirm
                                        title="Удалить документ из реестра?"
                                        okText="Да"
                                        cancelText="Отмена"
                                        onConfirm={() => {
                                            props.rowDelClick(record)
                                        }}
                                    >
                                        <ButtonActionIcon
                                            title="Удалить документ из реестра?"
                                            className="action-cancel"
                                            icon={<CancelIcon />}
                                        />
                                    </Popconfirm>
                                </div>
                            )
                        },
                    },
                    // пока не знаю, пригодится ли
                    // {
                    //     title: <p className="RegisterData__subtitleText"></p>,
                    //     dataIndex: "invoiceId",
                    //     align: "center",
                    //     width: 50,
                    //     onCell: (record: IRegisterItemsData) => ({
                    //         colSpan:
                    //             props.createRegister || props.editRegister
                    //                 ? 1
                    //                 : 0,
                    //     }),
                    //     render: (
                    //         invoiceId: string,
                    //         record: IRegisterItemsData
                    //     ) => {
                    //         return (
                    //             <Popconfirm
                    //                 title="Удалить документ из реестра?"
                    //                 okText="Да"
                    //                 cancelText="Отмена"
                    //                 onConfirm={() => {
                    //                     props.rowDelClick(record)
                    //                 }}
                    //             >
                    //                 <ButtonActionIcon
                    //                     className="action-cancel"
                    //                     icon={<CancelIcon />}
                    //                 />
                    //             </Popconfirm>
                    //         )
                    //     },
                    // },
                ],
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            className="RegisterData"
            id="register-data"
            loading={props.loading}
            // @ts-ignore
            columns={columns}
            dataSource={props.data}
            bordered
            size="small"
            pagination={false}
            rowKey="invoiceId"
            sticky
            scroll={{ y: 392, x: "max-content" }}
            rowClassName={(record) => {
                return record.errors
                    ? "error RegisterData__rowTable"
                    : "RegisterData__rowTable"
            }}
            summary={() => {
                return (
                    <Table.Summary fixed="bottom">
                        <Table.Summary.Row>
                            <Table.Summary.Cell index={0} colSpan={4}>
                                <Row justify="center" align="middle">
                                    <Col>
                                        {props.createRegister ? (
                                            <div className="RegisterData__btns">
                                                <Popconfirm
                                                    title="Удалить несохраненные данные?"
                                                    okText="Да"
                                                    cancelText="Отмена"
                                                    onConfirm={() => {
                                                        props.cancelRegisterClick()
                                                    }}
                                                >
                                                    <ButtonDashed
                                                        text="Отменить"
                                                        className="invoice"
                                                    />
                                                </Popconfirm>
                                                <Popconfirm
                                                    title="Сохранить реестр приходных накладных?"
                                                    okText="Да"
                                                    cancelText="Отмена"
                                                    onConfirm={() => {
                                                        props.sendNewRegisterClick()
                                                    }}
                                                >
                                                    <BaseButton
                                                        width={85}
                                                        text="Отправить"
                                                        type="button"
                                                    />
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
                                                    <BaseButton
                                                        width={100}
                                                        text="Отправить и печатать"
                                                        type="button"
                                                    />
                                                </Popconfirm>
                                            </div>
                                        ) : props.editRegister ? (
                                            <div className="RegisterData__btns">
                                                <Popconfirm
                                                    title="Сохранить реестр приходных накладных?"
                                                    okText="Да"
                                                    cancelText="Отмена"
                                                    onConfirm={() => {
                                                        props.sendChgRegisterClick()
                                                    }}
                                                >
                                                    <BaseButton
                                                        width={85}
                                                        text="Сохранить"
                                                        type="button"
                                                    />
                                                </Popconfirm>
                                                <BaseButton
                                                    onClick={() => {
                                                        props.printStateRegisterDataClick()
                                                    }}
                                                    width={85}
                                                    text="Печатать"
                                                    type="button"
                                                />
                                                <Popconfirm
                                                    title="Отменить изменения в реестре?"
                                                    okText="Да"
                                                    cancelText="Отмена"
                                                    onConfirm={() => {
                                                        props.cancelChgRegisterClick()
                                                    }}
                                                >
                                                    <ButtonDashed
                                                        text="Отменить"
                                                        className="invoice"
                                                    />
                                                </Popconfirm>
                                            </div>
                                        ) : (
                                            <BaseButton
                                                onClick={() => {
                                                    props.printStateRegisterDataClick()
                                                }}
                                                width={90}
                                                text="Напечатать"
                                                type="button"
                                            />
                                        )}
                                    </Col>
                                </Row>
                            </Table.Summary.Cell>
                        </Table.Summary.Row>
                    </Table.Summary>
                )
            }}
        />
    )
}
