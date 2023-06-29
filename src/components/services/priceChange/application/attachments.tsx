import React, { Fragment } from 'react'
import { Button, Table, Upload, Popconfirm, Row, Col } from 'antd'
import { IAttachmentsProps } from 'types'
import { DeleteOutlined, PlusCircleOutlined } from '@ant-design/icons'
import { onChangeUpload } from 'containers/main/excel'
import { priceChangeApi } from 'api/priceChange/api'
import dayjs from 'dayjs'

export const AttachmentsComponent: React.FC<IAttachmentsProps> = (
    props: IAttachmentsProps
) => {
    const { data: response, isFetching: loading } =
        priceChangeApi.endpoints.getAttachments.useQuery(props.applicationId, {
            skip: !props.visible,
        })

    function getColumns() {
        const commonColumns = [
            {
                title: 'Наименование',
                dataIndex: 'name',
                align: 'left',
                className: 'min-width',
            },
            {
                title: 'Дата изменения',
                dataIndex: 'date',
                align: 'left',
                className: 'min-width',
                render: (date: string) => {
                    return dayjs(date, 'YYYY-MM-DDTHH:mm:ssZ').format(
                        'DD.MM.YYYY HH:mm'
                    )
                },
            },
            {
                title: 'Изменил',
                dataIndex: 'author',
                align: 'left',
                className: 'min-width',
            },
            {
                title: '',
                dataIndex: 'id',
                align: 'center',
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
        <Fragment>
            <Row style={{ width: '100%', paddingBottom: 20 }}>
                <Col>
                    <Upload
                        customRequest={props.uploadFile}
                        onChange={onChangeUpload}
                        showUploadList={false}
                    >
                        <Button
                            size="small"
                            key="uploadFile"
                            title="Загрузить"
                            icon={
                                <PlusCircleOutlined
                                    style={{
                                        color: 'var(--COLOR_GREEN_BUTTON)',
                                    }}
                                    rev={undefined}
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
                loading={loading}
                //@ts-ignore
                columns={columns}
                dataSource={response ? response.data : []}
                rowKey="id"
                bordered
                size={'small'}
                pagination={false}
                scroll={{ x: 'max-content' }}
            />
        </Fragment>
    )
}
