/* eslint-disable */

import React, { useMemo } from "react"
import { Button, Space, Table } from "antd"
import { IGroupCopyProps } from "types"
import { CloseOutlined, CheckCircleOutlined } from "@ant-design/icons"
import "./styles.css"
import { ModalDraggable } from "containers/main/draggableModal"
import { VList } from "virtuallist-antd"

export const GroupCopyComponent: React.FC<IGroupCopyProps> = (
    props: IGroupCopyProps
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: "Номенклатура",
                dataIndex: "name",
                align: "left",
                width: 500,
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    const vc1 = useMemo(() => {
        return VList({
            height: "calc(50vh)",
            vid: "virtual-group-copy-table",
        })
    }, [])

    return (
        <ModalDraggable
            className="modal"
            width="400px"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title={
                "Копирование " +
                (props.copyParams.field === "comment"
                    ? "комментария"
                    : "цены") +
                ": '" +
                props.copyParams.value +
                "'"
            }
            open={props.visible}
            onCancel={props.closeModal}
            footer={
                <Space>
                    <Button
                        className="red"
                        onClick={props.closeModal}
                        key="cancel"
                        icon={<CloseOutlined rev={undefined} />}
                    >
                        Отмена
                    </Button>

                    <Button
                        className="green"
                        icon={<CheckCircleOutlined rev={undefined} />}
                        key="save"
                        onClick={() => props.applyParameters()}
                    >
                        Заполнить
                    </Button>
                </Space>
            }
        >
            <Table
                id="group-copy-table"
                style={{ width: "100%" }}
                //@ts-ignore
                columns={columns}
                dataSource={props.data}
                rowKey="id"
                bordered
                size={"small"}
                pagination={false}
                scroll={{ x: "max-content", y: "calc(50vh)" }}
                components={vc1}
                rowSelection={{
                    type: "checkbox",
                    selectedRowKeys: props.selectedRowKeys,
                    onChange: (selectedRowKeys, selectedRows) => {
                        props.setSelectedRowKeys(selectedRowKeys)
                    },
                    getCheckboxProps: (record) => ({
                        name: record.name,
                    }),
                }}
            />
        </ModalDraggable>
    )
}
