// /* eslint-disable */

import React, { useMemo } from "react"
import { Space, Table } from "antd"
import { IGroupCopyProps } from "types"
import "./styles.css"
import { ModalDraggable } from "containers/main/draggableModal"
import { VList } from "virtuallist-antd"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ReactComponent as ModalCloseIcon } from "icons/cancel-icon.svg"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"

export const GroupCopyComponent: React.FC<IGroupCopyProps> = (
    props: IGroupCopyProps
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <p className="GroupCopyComponent__headerTitle">
                        Номенклатура
                    </p>
                ),
                dataIndex: "name",
                align: "left",
                width: 500,
                ellipsis: true,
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
            className="modal GroupCopyComponent"
            width="calc(60dvw)"
            centered
            keyboard
            maskClosable={false}
            getContainer={false}
            closeIcon={<ModalCloseIcon />}
            title={
                <TitleModal
                    text={`Копирование ${
                        props.copyParams.field === "comment"
                            ? "комментария"
                            : "цены"
                    }: '${props.copyParams.value}'`}
                />
            }
            open={props.visible}
            onCancel={props.closeModal}
            footer={
                <Space>
                    <ButtonDashed
                        onClick={props.closeModal}
                        key="cancel"
                        text="Отмена"
                    />
                    <BaseButton
                        type="button"
                        key="save"
                        onClick={() => {
                            props.applyParameters()
                        }}
                        text="Заполнить"
                    />
                </Space>
            }
        >
            <Table
                id="group-copy-table"
                style={{ width: "100%" }}
                // @ts-ignore
                columns={columns}
                dataSource={props.data}
                rowKey="id"
                bordered
                size="small"
                pagination={false}
                scroll={{ x: "max-content", y: "calc(50vh)" }}
                components={vc1}
                rowClassName="GroupCopyComponent__row"
                rowSelection={{
                    type: "checkbox",
                    selectedRowKeys: props.selectedRowKeys,
                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                    onChange: (selectedRowKeys, selectedRows) => {
                        props.setSelectedRowKeys(selectedRowKeys)
                    },
                    getCheckboxProps: (record) => {
                        return {
                            name: record.name,
                        }
                    },
                }}
            />
        </ModalDraggable>
    )
}
