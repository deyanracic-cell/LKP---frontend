// /* eslint-disable */

import React, { useMemo } from "react"
import {
    Button,
    Col,
    Form,
    InputNumber,
    Row,
    Select,
    Space,
    Spin,
    Table,
} from "antd"
import { IGroupProps, IValue, IGroupData } from "types"
// eslint-disable-next-line import/no-extraneous-dependencies
import { CopyOutlined, EditOutlined } from "@ant-design/icons"
import "./styles.css"
import { ModalDraggable } from "containers/main/draggableModal"
import { COLOR_GREEN_BUTTON } from "const/constants"
import { VList } from "virtuallist-antd"
import { ReactComponent as ModalCloseIcon } from "icons/cancel-icon.svg"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"

const { Option } = Select
export const GroupComponent: React.FC<IGroupProps> = (props: IGroupProps) => {
    function getColumns() {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const commonColumns: any = [
            {
                title: (
                    <p className="GroupComponent__headerTitle">Номенклатура</p>
                ),
                dataIndex: "name",
                align: "left",
                width: 400,
                ellipsis: true,
            },
        ]
        if (props.fieldValue.includes("price")) {
            commonColumns.push({
                title: (
                    <p className="GroupComponent__headerTitle">Новая цена</p>
                ),
                // dataIndex: "name",
                align: "right",
                width: 120,
                ellipsis: true,
                render: (
                    column: IGroupData,
                    record: IGroupData,
                    index: number
                ) => {
                    return (
                        <Space size={1}>
                            <Form.Item
                                name={props.nameNewPrice(record.id)}
                                style={{ marginRight: 0 }}
                            >
                                <InputNumber
                                    type="number"
                                    min="0"
                                    style={{ width: "100%" }}
                                    onChange={(value: string | null) => {
                                        props.onInputChange("price", [
                                            {
                                                index,
                                                value: value || "",
                                            },
                                        ])
                                    }}
                                />
                            </Form.Item>
                            <Button
                                title="Копировать значение"
                                type="link"
                                size="small"
                                onClick={() => {
                                    props.copyPriceClick(record.id)
                                }}
                                icon={<CopyOutlined rev={undefined} />}
                            />
                        </Space>
                    )
                },
            })
        }
        if (props.fieldValue.includes("comment")) {
            commonColumns.push({
                title: (
                    <p className="GroupComponent__headerTitle">Комментарий</p>
                ),
                dataIndex: "comment",
                className: "comment min-width",
                align: "right",
                ellipsis: true,
                width: 120,
                render: (
                    comment: string,
                    record: IGroupData,
                    index: number
                ) => {
                    return (
                        <Space size={1}>
                            <span data-comment>{comment}</span>
                            <Button
                                title="Копировать комментарий"
                                type="link"
                                size="small"
                                onClick={() => {
                                    props.copyCommentClick(record.id, comment)
                                }}
                                icon={<CopyOutlined rev={undefined} />}
                            />
                            <Button
                                icon={<EditOutlined rev={undefined} />}
                                style={{
                                    color: COLOR_GREEN_BUTTON,
                                }}
                                title="Редактировать комментарий"
                                type="link"
                                size="small"
                                onClick={() => {
                                    props.openCommentModal(index, comment)
                                }}
                            />
                        </Space>
                    )
                },
            })
        }

        return commonColumns
    }

    const columns = getColumns()

    const vc1 = useMemo(() => {
        return VList({
            height: "calc(50vh)",
            vid: "virtual-group-table",
        })
    }, [])

    return (
        <ModalDraggable
            className="modal GroupComponent"
            width="calc(80vw)"
            centered
            keyboard
            maskClosable={false}
            getContainer={false}
            title={<TitleModal text="Групповое заполнение заявки" />}
            open={props.visible}
            onCancel={props.closeModal}
            closeIcon={<ModalCloseIcon />}
            footer={
                <Space>
                    <ButtonDashed
                        onClick={props.closeModal}
                        key="cancel"
                        text="Отмена"
                    />
                    <BaseButton
                        key="save"
                        type="button"
                        text="Заполнить"
                        onClick={() => {
                            props.applyParameters()
                        }}
                    />
                </Space>
            }
        >
            <Spin size="large" spinning={props.loading}>
                <Form
                    form={props.form}
                    layout="inline"
                    size="small"
                    initialValues={{
                        field: ["price", "comment"],
                    }}
                >
                    <Row style={{ width: "100%" }}>
                        <Col flex={1}>
                            <Form.Item
                                name="field"
                                label="Поле"
                                rules={[{ required: true, message: "" }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Выберите поля для заполнения"
                                    optionFilterProp="children"
                                    allowClear
                                    onChange={(value: string[]) => {
                                        props.onSelectFieldChange(value)
                                    }}
                                >
                                    <Option value="price">Новая цена</Option>
                                    <Option value="comment">Комментарий</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col flex={2}>
                            <Form.Item
                                name="region"
                                labelCol={{ span: 5 }}
                                style={{ marginRight: 0 }}
                                label="Регион"
                                rules={[{ required: true, message: "" }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Выберите регионы для заполнения"
                                    optionFilterProp="children"
                                    allowClear
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) => {
                                        return option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }}
                                    onChange={(value: string | string[]) => {
                                        // @ts-ignore
                                        if (value.includes("all")) {
                                            props.form.setFieldsValue({
                                                region: props.regions.map(
                                                    (param: IValue) => {
                                                        return param.id
                                                    }
                                                ),
                                            })
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.regions.map((param: IValue) => {
                                        return (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.value}
                                            </Option>
                                        )
                                    })}
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Table
                        id="group-table"
                        style={{ width: "100%" }}
                        // loading={props.loading}
                        // @ts-ignore
                        columns={columns}
                        dataSource={props.data}
                        rowKey="id"
                        bordered
                        size="small"
                        pagination={false}
                        rowClassName="GroupComponent__row"
                        scroll={{ x: "max-content", y: "calc(50vh)" }}
                        components={vc1}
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
                        onRow={(record, rowIndex) => {
                            return {
                                // eslint-disable-next-line consistent-return
                                onDoubleClick: (event) => {
                                    // @ts-ignore
                                    const td = event.target.closest("td")
                                    if (
                                        // @ts-ignore
                                        !td.classList.contains("comment") ||
                                        rowIndex === undefined
                                    )
                                        return false
                                    // @ts-ignore
                                    const text =
                                        td.querySelector("[data-comment]")
                                    props.openCommentModal(
                                        rowIndex,
                                        text.innerText
                                    )
                                },
                            }
                        }}
                    />
                </Form>
            </Spin>
        </ModalDraggable>
    )
}
