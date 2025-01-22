/* eslint-disable */

import { Button, Table, Upload, Popconfirm, Row, Col } from "antd"
import { DeleteOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { beforeUploadFile, onChangeUpload } from "containers/main/excel"
import dayjs from "dayjs"
import { IAttachmentsResponse } from "api/types"
import { DateFormat } from "types"

interface IAttachmentsProps {
    applicationId: string
    visible: boolean
    loading: boolean
    uploadFile: any
    deleteFile: (fileId: string) => void
    response: IAttachmentsResponse | undefined
    accept?: string[]
}

export const AttachmentsComponent: React.FC<IAttachmentsProps> = (
    props: IAttachmentsProps
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: "Наименование",
                dataIndex: "name",
                align: "left",
                className: "min-width",
            },
            {
                title: "Дата изменения",
                dataIndex: "date",
                align: "left",
                className: "min-width",
                render: (date: string) => {
                    return dayjs(date, DateFormat.toStringYYY).format(
                        "DD.MM.YYYY HH:mm"
                    )
                },
            },
            {
                title: "Изменил",
                dataIndex: "author",
                align: "left",
                className: "min-width",
            },
            {
                title: "",
                dataIndex: "id",
                align: "center",
                width: 40,
                render: (id: string) => {
                    return (
                        <Popconfirm
                            title="Удалить файл?"
                            okText="Да"
                            cancelText="Отмена"
                            onConfirm={() => {
                                props.deleteFile(id)
                            }}
                        >
                            <Button
                                className="red"
                                icon={<DeleteOutlined rev={undefined} />}
                                shape="circle"
                            />
                        </Popconfirm>
                    )
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()
    return (
        <>
            <Row style={{ width: "100%", paddingBottom: 20 }}>
                <Col>
                    <Upload
                        customRequest={props.uploadFile}
                        onChange={onChangeUpload}
                        showUploadList={false}
                        {...(props.accept
                            ? { accept: props.accept.toString() }
                            : {})}
                        {...(props.accept
                            ? {
                                  beforeUpload: (file) =>
                                      beforeUploadFile(file, props.accept),
                              }
                            : {})}
                    >
                        <Button
                            size="small"
                            key="uploadFile"
                            title="Загрузить"
                            icon={
                                <PlusCircleOutlined
                                    rev={undefined}
                                    style={{
                                        color: "var(--COLOR_GREEN_BUTTON)",
                                    }}
                                />
                            }
                        >
                            Загрузить
                        </Button>
                    </Upload>
                </Col>
            </Row>
            <Table
                id="application-file-table"
                loading={props.loading}
                // @ts-ignore
                columns={columns}
                dataSource={props.response ? props.response.data : []}
                rowKey="id"
                bordered
                size="small"
                pagination={false}
                scroll={{ x: "max-content", y: 300 }}
            />
        </>
    )
}
