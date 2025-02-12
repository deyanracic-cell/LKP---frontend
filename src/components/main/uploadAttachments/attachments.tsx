import { Button, Table, Upload, Popconfirm, Row, Col } from "antd"
// eslint-disable-next-line import/no-extraneous-dependencies
import { DeleteOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { beforeUploadFile, onChangeUpload } from "containers/main/excel"
import dayjs from "dayjs"
import { IAttachmentsResponse } from "api/types"
import { DateFormat } from "types"
import "./styles.css"

interface IAttachmentsProps {
    applicationId: string
    visible: boolean
    loading: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    uploadFile: any
    deleteFile: (fileId: string) => void
    response: IAttachmentsResponse | undefined
    // eslint-disable-next-line react/require-default-props
    accept?: string[]
}

export const AttachmentsComponent: React.FC<IAttachmentsProps> = (
    props: IAttachmentsProps
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <p className="AttachmentsComponent__tableTitle">
                        Наименование
                    </p>
                ),
                dataIndex: "name",
                align: "left",
                className: "min-width",
            },
            {
                title: (
                    <p className="AttachmentsComponent__tableTitle">
                        Дата изменения
                    </p>
                ),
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
                title: (
                    <p className="AttachmentsComponent__tableTitle">Изменил</p>
                ),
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
                                className="red AttachmentsComponent__tableDeleteButton"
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
        <div className="AttachmentsComponent">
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
                                  beforeUpload: (file) => {
                                      return beforeUploadFile(
                                          file,
                                          props.accept
                                      )
                                  },
                              }
                            : {})}
                    >
                        <Button
                            className="AttachmentsComponent__uploadButton"
                            size="small"
                            key="uploadFile"
                            title="Загрузить"
                            icon={
                                <PlusCircleOutlined
                                    rev={undefined}
                                    style={{
                                        color: "var(--COLOR_BASE_BTN)",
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
                id="application-file-table AttachmentsComponent__table"
                className="AttachmentsComponent__table"
                // loading={props.loading}
                // @ts-ignore
                columns={columns}
                dataSource={props.response ? props.response.data : []}
                rowKey="id"
                bordered={false}
                size="small"
                pagination={false}
                scroll={{ x: "max-content", y: 300 }}
            />
        </div>
    )
}
