/* eslint-disable */

import React, { useMemo } from "react"
import {
    Button,
    Form,
    Radio,
    Space,
    Spin,
    Table,
    Input,
    DatePicker,
    Switch,
    Tooltip,
    Upload,
    Row,
    Col,
    Popconfirm,
    Tabs,
    Modal,
} from "antd"
import { getColumnSearchProps, noWrapTitle } from "modules/utils"
import {
    actionStatus,
    DateFormat,
    IApplicationProps,
    IWaresLists,
    StatusApplication,
} from "types"
import { ReactComponent as ExcelIcon } from "icons/excel.svg"
import { ReactComponent as ButtonDeleteIcon } from "icons/delete.svg"
import locale from "antd/es/date-picker/locale/ru_RU"
import dayjs, { Dayjs } from "dayjs"
import {
    SendOutlined,
    InfoCircleOutlined,
    ReloadOutlined,
    CloseOutlined,
    CheckCircleOutlined,
    CopyOutlined,
    CheckOutlined,
    ExclamationCircleOutlined,
    WarningTwoTone,
    SearchOutlined,
} from "@ant-design/icons"
import "./styles.css"
import {
    beforeUploadExcel,
    excelMimeTypes,
    onChangeUpload,
} from "containers/main/excel"
import { ModalDraggable } from "containers/main/draggableModal"
import { AttachmentsContainer } from "containers/services/priceChange/application/attachments"
import { priceChangeApi } from "api/priceChange/api"
import { COLOR_SELECTED_ITEMS } from "const/constants"
import { VList } from "virtuallist-antd"
// const { confirm } = Modal;

export const ApplicationComponent: React.FC<IApplicationProps> = (
    props: IApplicationProps
) => {
    const { data: directions } =
        priceChangeApi.endpoints.getDirections.useQuery()
    function getColumns() {
        const commonColumns = [
            {
                title: "Группа прайса",
                dataIndex: "group",
                key: "group",
                align: "left",
                className: "min-width",
            },
            {
                title: "Номенклатура",
                children: [
                    {
                        title: (
                            <Tooltip
                                title="Показывать только активную номенклатуру"
                                key="disabled"
                            >
                                <Space>
                                    <Switch
                                        defaultChecked={props.activeWares}
                                        onChange={props.setActiveWares}
                                    />
                                    Активные
                                </Space>
                            </Tooltip>
                        ),
                        dataIndex: "activity",
                        key: "activity",
                        align: "center",
                        width: 120,
                        render: (activity: boolean) => {
                            return activity ? (
                                <CheckOutlined
                                    style={{ color: "green" }}
                                    rev={undefined}
                                />
                            ) : (
                                <ButtonDeleteIcon />
                            )
                        },
                    },
                    {
                        title: noWrapTitle("Код"),
                        dataIndex: "code",
                        key: "code",
                        align: "left",
                        width: 100,
                        ...getColumnSearchProps("code", "по коду"),
                    },
                    {
                        title: noWrapTitle("Наименование"),
                        dataIndex: "name",
                        key: "name",
                        align: "center",
                        width: 120,
                        ...getColumnSearchProps("name", "по наименованию"),
                        render: (name: string, record: IWaresLists) => {
                            return (
                                <Row align="middle" wrap={false}>
                                    <Col>
                                        {record.warning ? (
                                            <Button
                                                type="link"
                                                size="small"
                                                title="Подробнее об ошибке"
                                                style={{ padding: 0 }}
                                                icon={
                                                    <WarningTwoTone
                                                        twoToneColor={
                                                            COLOR_SELECTED_ITEMS
                                                        }
                                                        rev={undefined}
                                                    />
                                                }
                                                onClick={(event) => {
                                                    Modal.warning({
                                                        title: "Внимание!",
                                                        content:
                                                            record.warningDescription,
                                                    })
                                                }}
                                            />
                                        ) : (
                                            ""
                                        )}
                                    </Col>
                                    <Col>
                                        <span style={{ whiteSpace: "nowrap" }}>
                                            {name}
                                        </span>
                                    </Col>
                                    <Col
                                        flex="auto"
                                        style={{ textAlign: "right" }}
                                    >
                                        <Button
                                            type="link"
                                            size="small"
                                            title="История изменения цены"
                                            style={{ padding: 0 }}
                                            icon={
                                                <InfoCircleOutlined
                                                    rev={undefined}
                                                />
                                            }
                                            onClick={(event) => {
                                                // If you don't want click extra trigger collapse, you can prevent this:
                                                event.stopPropagation()
                                                props.historyClick(record)
                                            }}
                                        />
                                    </Col>
                                </Row>

                                // <Space direction="horizontal">
                                //   <span style={{ whiteSpace: "nowrap" }}>{name}</span>
                                //   <Button
                                //     type="link"
                                //     size="small"
                                //     title="История изменения цены"
                                //     style={{ padding: 0 }}
                                //     icon={<InfoCircleOutlined />}
                                //     onClick={(event) => {
                                //       // If you don't want click extra trigger collapse, you can prevent this:
                                //       event.stopPropagation();
                                //       props.historyClick(record);
                                //     }}
                                //   />
                                // </Space>
                            )
                        },
                    },
                    {
                        title: noWrapTitle("Производитель"),
                        dataIndex: "producer",
                        key: "producer",
                        align: "left",
                        width: 150,
                    },
                ],

                ...getColumnSearchProps(
                    "",
                    "по ШК/Артикулу",
                    props.confirmSearch,
                    undefined,
                    <Button type="dashed">
                        <SearchOutlined
                            style={{ fontSize: "18px" }}
                            rev={undefined}
                        />
                    </Button>
                ),
            },

            ...props.getColumnsAdd(props.regions, props.approvalPositions),
        ]

        return commonColumns
    }

    const columns = getColumns()

    const vc1 = useMemo(() => {
        return VList({
            height: "calc(30vh)",
            vid: "virtual-application-table",
            resetTopWhenDataChange: true,
        })
    }, [])
    const items = [
        {
            label: "Основное",
            key: "main",
            children: (
                <Form
                    // labelCol={{ span: 7 }}
                    form={props.form}
                    layout="inline"
                    size="small"
                    initialValues={{
                        direction: directions ? directions[0].value : "",
                    }}
                >
                    <Row style={{ width: "100%" }}>
                        <Col>
                            <Form.Item
                                name="direction"
                                label="Заявка в"
                                // labelCol={{ span: 7 }}
                                rules={[{ required: true, message: "" }]}
                            >
                                <Radio.Group
                                    options={directions}
                                    optionType="button"
                                />
                            </Form.Item>
                        </Col>
                        <Col>
                            <Form.Item
                                name="dateFrom"
                                label="Применить с"
                                // labelCol={{ span: 10 }}
                                // rules={[{ required: true, message: "" }]}
                                rules={[
                                    { required: true, message: "" },
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            if (
                                                dayjs().isSameOrAfter(
                                                    value,
                                                    "day"
                                                )
                                            ) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Выберите дату применения больше текущей"
                                                    )
                                                )
                                            }
                                            return Promise.resolve()
                                        },
                                    }),
                                ]}
                            >
                                <DatePicker
                                    format={DateFormat.toStringDDDot}
                                    size="small"
                                    locale={locale}
                                    disabledDate={(currentDate: Dayjs) => {
                                        return dayjs().isSameOrAfter(
                                            currentDate,
                                            "day"
                                        )
                                    }}
                                />
                            </Form.Item>
                        </Col>
                        <Col flex={"auto"}></Col>
                        <Col>
                            <Form.Item
                                // name="status"
                                label="Статус заявки"
                                // labelCol={{ span: 13 }}
                            >
                                {props.statusApplication.value}
                            </Form.Item>
                        </Col>
                        {actionStatus
                            .get(
                                props.statusApplication.id as StatusApplication
                            )
                            ?.access.includes("group") ? (
                            <Col>
                                <Button
                                    // className="green"
                                    key="group"
                                    icon={<CopyOutlined rev={undefined} />}
                                    onClick={() => props.groupClick()}
                                >
                                    Групповое заполнение
                                </Button>
                            </Col>
                        ) : (
                            ""
                        )}
                    </Row>
                    {props.baseDocument?.id ? (
                        <Row style={{ width: "100%", marginTop: 10 }}>
                            <Col>
                                <Form.Item
                                    label="Основание"
                                    // labelCol={{ span: 7 }}
                                >
                                    {props.baseDocument.value}
                                </Form.Item>
                            </Col>
                        </Row>
                    ) : (
                        ""
                    )}
                    <Table
                        id="application-wares-table"
                        // loading={props.loading}
                        //@ts-ignore
                        columns={columns}
                        dataSource={props.data}
                        rowKey="id"
                        bordered
                        size={"small"}
                        pagination={false}
                        // pagination={false}
                        // sticky={true}
                        scroll={{ x: "max-content", y: "calc(30vh)" }}
                        components={vc1}
                        rowClassName={() => "editable-row"}
                        onRow={(record, rowIndex) => {
                            return {
                                onDoubleClick: (event) => {
                                    //@ts-ignore
                                    const td = event.target.closest("td")
                                    if (
                                        !td.classList.contains("comment") ||
                                        rowIndex === undefined ||
                                        !actionStatus
                                            .get(
                                                props.statusApplication
                                                    .id as StatusApplication
                                            )
                                            ?.access.includes("edit")
                                    )
                                        return false
                                    const regId = td
                                        .querySelector("[data-region]")
                                        .getAttribute("data-region")
                                    props.openCommentModal(
                                        rowIndex,
                                        regId,
                                        td.innerText,
                                        record.id
                                    )
                                },
                            }
                        }}
                    />
                    <Form.Item
                        name="comment"
                        label="Комментарий"
                        // labelCol={{ span: 1 }}
                        style={{ width: "100%" }}
                        rules={[{ required: true, message: "" }]}
                    >
                        <Input />
                    </Form.Item>
                </Form>
            ),
        },
    ]
    // if (props.editApplicationId) {
    items.push({
        label: "Вложения",
        key: "attachments",
        children: <AttachmentsContainer />,
    })
    // }

    return (
        <ModalDraggable
            className="modal application-price-change"
            width="calc(90vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title={
                <Row
                    gutter={24}
                    align="middle"
                    style={{ marginRight: 0, marginLeft: 0, width: "100%" }}
                >
                    <Col style={{ paddingLeft: 0 }}>
                        {props.titleApplication}
                    </Col>

                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("upload") ? (
                        <Col>
                            <Upload
                                accept={excelMimeTypes.toString()}
                                customRequest={props.uploadExcel}
                                beforeUpload={beforeUploadExcel}
                                onChange={onChangeUpload}
                                showUploadList={false}
                            >
                                <Button
                                    disabled={props.loading}
                                    key="upload"
                                    title="Загрузить"
                                    ghost={true}
                                    shape="circle"
                                    icon={<ExcelIcon />}
                                />
                            </Upload>
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("download") ? (
                        <Col>
                            <Button
                                disabled={props.loading}
                                key="download"
                                title="Выгрузить"
                                ghost={true}
                                shape="circle"
                                icon={<ExcelIcon />}
                                onClick={(e) => {
                                    props.handleClickDownloadExcel()
                                }}
                            ></Button>
                        </Col>
                    ) : (
                        ""
                    )}
                </Row>
            }
            open={props.visible}
            onCancel={props.closeModal}
            footer={
                <Row
                    gutter={12}
                    justify="end"
                    style={{ marginRight: 0, marginLeft: 0, width: "100%" }}
                >
                    <Col>
                        <Button
                            disabled={props.loading}
                            className="red"
                            onClick={props.closeModal}
                            key="cancel"
                            icon={<CloseOutlined rev={undefined} />}
                        >
                            Отмена{" "}
                        </Button>
                    </Col>
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("save") ? (
                        <Col>
                            <Button
                                disabled={props.loading}
                                className="green"
                                key="save"
                                icon={<CheckCircleOutlined rev={undefined} />}
                                onClick={() =>
                                    props.applyParameters(
                                        StatusApplication.formation
                                    )
                                }
                            >
                                Записать и закрыть
                            </Button>
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("formation") ? (
                        <Col>
                            <Button
                                disabled={props.loading}
                                className="primary"
                                key="formation"
                                icon={<CheckCircleOutlined rev={undefined} />}
                                onClick={() =>
                                    props.applyParameters(
                                        StatusApplication.formed,
                                        (applicationId: string) => {
                                            Modal.confirm({
                                                title: "Отправить заявку на согласование?",
                                                centered: true,
                                                icon: (
                                                    <ExclamationCircleOutlined
                                                        rev={undefined}
                                                    />
                                                ),
                                                onOk() {
                                                    props.sendToApproveClick(
                                                        applicationId
                                                    )
                                                },
                                            })
                                        }
                                    )
                                }
                            >
                                Сформировать заявку
                            </Button>
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("saveReApprove") ? (
                        <Col>
                            <Button
                                disabled={props.loading}
                                className="primary"
                                key="saveReApprove"
                                icon={<CheckCircleOutlined rev={undefined} />}
                                onClick={() =>
                                    props.applyParameters(
                                        StatusApplication.reApprove
                                    )
                                }
                            >
                                Сохранить
                            </Button>
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("cancelFormation") ? (
                        <Col>
                            <Button
                                disabled={props.loading}
                                key="cancelFormation"
                                className="primary"
                                icon={<CloseOutlined rev={undefined} />}
                                onClick={(e) => {
                                    props.cancelFormationClick()
                                }}
                            >
                                Отменить формирование заявки
                            </Button>
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("sendToApprove") ? (
                        <Col>
                            <Popconfirm
                                title="Дальнейшее изменение заявки будет невозможно. Продолжить?"
                                onConfirm={() => props.sendToApproveClick()}
                                // okText="Yes"
                            >
                                <Button
                                    disabled={props.loading}
                                    key="sendToApprove"
                                    className="primary"
                                    icon={<SendOutlined rev={undefined} />}
                                >
                                    Отправить на согласование
                                </Button>
                            </Popconfirm>
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("reApprove") ? (
                        <Col>
                            <Popconfirm
                                title="Отправить заявку на пересогласование?"
                                onConfirm={() => props.reApproveClick()}
                                // okText="Yes"
                            >
                                <Button
                                    disabled={props.loading}
                                    key="reApprove"
                                    className="primary"
                                    icon={<ReloadOutlined rev={undefined} />}
                                >
                                    Пересогласовать
                                </Button>
                            </Popconfirm>
                        </Col>
                    ) : (
                        ""
                    )}
                </Row>
            }
        >
            <Spin spinning={props.loading} delay={300}>
                <Tabs
                    activeKey={props.activeKey}
                    items={items}
                    onTabClick={(key: string, event: any) => {
                        if (key === "attachments" && !props.editApplicationId) {
                            Modal.confirm({
                                title: "Перед добавлением вложений необходимо записать заявку. Записать?",
                                centered: true,
                                icon: (
                                    <ExclamationCircleOutlined
                                        rev={undefined}
                                    />
                                ),
                                onOk() {
                                    props.applyParameters(
                                        StatusApplication.formation,
                                        () => props.setActiveKey(key)
                                    )
                                },
                            })
                        } else {
                            props.setActiveKey(key)
                        }
                    }}
                ></Tabs>
            </Spin>
        </ModalDraggable>
    )
}
