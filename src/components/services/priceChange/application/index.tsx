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
import { getColumnSearchProps } from "modules/utils"
import {
    actionStatus,
    DateFormat,
    IApplicationProps,
    IWaresLists,
    StatusApplication,
} from "types"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ReactComponent as ButtonDeleteIcon } from "icons/delete.svg"
import locale from "antd/es/date-picker/locale/ru_RU"
import dayjs, { Dayjs } from "dayjs"
import {
    InfoCircleOutlined,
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
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { ReactComponent as CloseIcon } from "../../../../icons/cancel-icon.svg"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"

// const { confirm } = Modal;

export const ApplicationComponent: React.FC<IApplicationProps> = (
    props: IApplicationProps
) => {
    const { data: directions } =
        priceChangeApi.endpoints.getDirections.useQuery()
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <p className="ApplicationComponent__tableTitle">
                        Группа прайса
                    </p>
                ),
                dataIndex: "group",
                key: "group",
                align: "left",
                className: "min-width",
            },
            {
                title: (
                    <p className="ApplicationComponent__tableTitle">
                        Номенклатура
                    </p>
                ),
                children: [
                    {
                        title: (
                            <Tooltip
                                title="Показывать только активную номенклатуру"
                                key="disabled"
                            >
                                <Space>
                                    <Switch
                                        className="ApplicationComponent__tableSwitch"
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
                        title: (
                            <p className="ApplicationComponent__tableTitle">
                                Код
                            </p>
                        ),
                        dataIndex: "code",
                        key: "code",
                        align: "left",
                        width: 100,
                        ...getColumnSearchProps("code", "по коду"),
                    },
                    {
                        title: (
                            <p className="ApplicationComponent__tableTitle">
                                Наименование
                            </p>
                        ),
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
                        title: (
                            <p className="ApplicationComponent__tableTitle">
                                Производитель
                            </p>
                        ),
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
            label: <p className="ApplicationComponent__tabTitle">Основное</p>,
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
                    <div className="ApplicationComponent__formFilter">
                        <Col>
                            <Form.Item
                                className="ApplicationComponent__filterItem"
                                name="direction"
                                label={
                                    <p className="ApplicationComponent__filterTitle">
                                        Заявка в
                                    </p>
                                }
                                // labelCol={{ span: 7 }}
                                rules={[{ required: true, message: "" }]}
                            >
                                <Radio.Group
                                    className="ApplicationComponent__filterRadio"
                                    options={directions}
                                    optionType="button"
                                />
                            </Form.Item>
                        </Col>
                        <Col>
                            <Form.Item
                                className="ApplicationComponent__filterItem"
                                name="dateFrom"
                                label={
                                    <p className="ApplicationComponent__filterTitle">
                                        Применить с
                                    </p>
                                }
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
                                    className="ApplicationComponent__filterDatePicker"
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
                        <Col>
                            <Form.Item
                                className="ApplicationComponent__filterItem"
                                // name="status"
                                label={
                                    <p className="ApplicationComponent__filterTitle">
                                        Статус заявки
                                    </p>
                                }
                                // labelCol={{ span: 13 }}
                            >
                                <p className="ApplicationComponent__statusValue">
                                    {props.statusApplication.value}
                                </p>
                            </Form.Item>
                        </Col>
                        {actionStatus
                            .get(
                                props.statusApplication.id as StatusApplication
                            )
                            ?.access.includes("group") ? (
                            <Col>
                                <Button
                                    className="ApplicationComponent__groupFill"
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
                    </div>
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
                        id="application-wares-table ApplicationComponent__table"
                        className="ApplicationComponent__table"
                        // loading={props.loading}
                        //@ts-ignore
                        columns={columns}
                        dataSource={props.data}
                        rowKey="id"
                        bordered
                        size="small"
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
                        label={
                            <p className="ApplicationComponent__filterTitle">
                                Комментарий
                            </p>
                        }
                        // labelCol={{ span: 1 }}
                        style={{ width: "100%" }}
                        rules={[{ required: true, message: "" }]}
                    >
                        <Input className="ApplicationComponent__commentValue" />
                    </Form.Item>
                </Form>
            ),
        },
    ]
    // if (props.editApplicationId) {
    items.push({
        label: <p className="ApplicationComponent__tabTitle">Вложения</p>,
        key: "attachments",
        children: <AttachmentsContainer />,
    })
    // }

    return (
        <ModalDraggable
            className="modal application-price-change ApplicationComponent"
            width="calc(90vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title={
                <div className="ApplicationComponent__headerContainer">
                    <TitleModal text={props.titleApplication} />
                    <div className="ApplicationComponent__headerBtns">
                        {actionStatus
                            .get(
                                props.statusApplication.id as StatusApplication
                            )
                            ?.access.includes("upload") ? (
                            <Upload
                                accept={excelMimeTypes.toString()}
                                customRequest={props.uploadExcel}
                                beforeUpload={beforeUploadExcel}
                                onChange={onChangeUpload}
                                showUploadList={false}
                            >
                                <ButtonIcon
                                    disabled={props.loading}
                                    key="upload"
                                    title="Загрузить"
                                    className="upload"
                                    icon={<ExcelIcon />}
                                />
                            </Upload>
                        ) : (
                            ""
                        )}
                        {actionStatus
                            .get(
                                props.statusApplication.id as StatusApplication
                            )
                            ?.access.includes("download") ? (
                            <ButtonIcon
                                disabled={props.loading}
                                key="download"
                                title="Загрузить"
                                className="upload"
                                icon={<ExcelIcon />}
                                onClick={(e) => {
                                    props.handleClickDownloadExcel()
                                }}
                            />
                        ) : (
                            ""
                        )}
                    </div>
                </div>
            }
            open={props.visible}
            onCancel={props.closeModal}
            closeIcon={<CloseIcon />}
            footer={
                <Row
                    className="ApplicationComponent__footer"
                    gutter={12}
                    justify="center"
                    style={{ marginRight: 0, marginLeft: 0, width: "100%" }}
                >
                    <Col>
                        {/* <Button
                            disabled={props.loading}
                            className="red"
                            onClick={props.closeModal}
                            key="cancel"
                            icon={<CloseOutlined rev={undefined} />}
                        >
                            Отмена{" "}
                        </Button> */}
                        <ButtonDashed
                            text="Отмена"
                            onClick={props.closeModal}
                            key="cancel"
                            disabled={props.loading}
                        />
                    </Col>
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("save") ? (
                        <Col>
                            <BaseButton
                                key="save"
                                text="Записать и закрыть"
                                disabled={props.loading}
                                onClick={() =>
                                    props.applyParameters(
                                        StatusApplication.formation
                                    )
                                }
                                type="button"
                            />
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("formation") ? (
                        <Col>
                            <BaseButton
                                key="formation"
                                text="Сформировать заявку"
                                disabled={props.loading}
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
                                type="button"
                            />
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("saveReApprove") ? (
                        <Col>
                            <BaseButton
                                disabled={props.loading}
                                key="saveReApprove"
                                text="Сохранить"
                                onClick={() =>
                                    props.applyParameters(
                                        StatusApplication.reApprove
                                    )
                                }
                                type="button"
                            />
                        </Col>
                    ) : (
                        ""
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("cancelFormation") ? (
                        <Col>
                            <ButtonDashed
                                disabled={props.loading}
                                key="cancelFormation"
                                text="Отменить формирование заявки"
                                onClick={(e) => {
                                    props.cancelFormationClick()
                                }}
                            />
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
                                <BaseButton
                                    disabled={props.loading}
                                    key="sendToApprove"
                                    text="Отправить на согласование"
                                    type="button"
                                />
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
                                <BaseButton
                                    disabled={props.loading}
                                    key="reApprove"
                                    text="Пересогласовать"
                                    type="button"
                                />
                            </Popconfirm>
                        </Col>
                    ) : (
                        ""
                    )}
                </Row>
                // <Row
                //     gutter={12}
                //     justify="end"
                //     style={{ marginRight: 0, marginLeft: 0, width: "100%" }}
                // >
                //     <Col>
                //         <Button
                //             disabled={props.loading}
                //             className="red"
                //             onClick={props.closeModal}
                //             key="cancel"
                //             icon={<CloseOutlined rev={undefined} />}
                //         >
                //             Отмена{" "}
                //         </Button>
                //     </Col>
                //     {actionStatus
                //         .get(props.statusApplication.id as StatusApplication)
                //         ?.access.includes("save") ? (
                //         <Col>
                //             <Button
                //                 disabled={props.loading}
                //                 className="green"
                //                 key="save"
                //                 icon={<CheckCircleOutlined rev={undefined} />}
                //                 onClick={() =>
                //                     props.applyParameters(
                //                         StatusApplication.formation
                //                     )
                //                 }
                //             >
                //                 Записать и закрыть
                //             </Button>
                //         </Col>
                //     ) : (
                //         ""
                //     )}
                //     {actionStatus
                //         .get(props.statusApplication.id as StatusApplication)
                //         ?.access.includes("formation") ? (
                //         <Col>
                //             <Button
                //                 disabled={props.loading}
                //                 className="primary"
                //                 key="formation"
                //                 icon={<CheckCircleOutlined rev={undefined} />}
                //                 onClick={() =>
                //                     props.applyParameters(
                //                         StatusApplication.formed,
                //                         (applicationId: string) => {
                //                             Modal.confirm({
                //                                 title: "Отправить заявку на согласование?",
                //                                 centered: true,
                //                                 icon: (
                //                                     <ExclamationCircleOutlined
                //                                         rev={undefined}
                //                                     />
                //                                 ),
                //                                 onOk() {
                //                                     props.sendToApproveClick(
                //                                         applicationId
                //                                     )
                //                                 },
                //                             })
                //                         }
                //                     )
                //                 }
                //             >
                //                 Сформировать заявку
                //             </Button>
                //         </Col>
                //     ) : (
                //         ""
                //     )}
                //     {actionStatus
                //         .get(props.statusApplication.id as StatusApplication)
                //         ?.access.includes("saveReApprove") ? (
                //         <Col>
                //             <Button
                //                 disabled={props.loading}
                //                 className="primary"
                //                 key="saveReApprove"
                //                 icon={<CheckCircleOutlined rev={undefined} />}
                //                 onClick={() =>
                //                     props.applyParameters(
                //                         StatusApplication.reApprove
                //                     )
                //                 }
                //             >
                //                 Сохранить
                //             </Button>
                //         </Col>
                //     ) : (
                //         ""
                //     )}
                //     {actionStatus
                //         .get(props.statusApplication.id as StatusApplication)
                //         ?.access.includes("cancelFormation") ? (
                //         <Col>
                //             <Button
                //                 disabled={props.loading}
                //                 key="cancelFormation"
                //                 className="primary"
                //                 icon={<CloseOutlined rev={undefined} />}
                //                 onClick={(e) => {
                //                     props.cancelFormationClick()
                //                 }}
                //             >
                //                 Отменить формирование заявки
                //             </Button>
                //         </Col>
                //     ) : (
                //         ""
                //     )}
                //     {actionStatus
                //         .get(props.statusApplication.id as StatusApplication)
                //         ?.access.includes("sendToApprove") ? (
                //         <Col>
                //             <Popconfirm
                //                 title="Дальнейшее изменение заявки будет невозможно. Продолжить?"
                //                 onConfirm={() => props.sendToApproveClick()}
                //                 // okText="Yes"
                //             >
                //                 <Button
                //                     disabled={props.loading}
                //                     key="sendToApprove"
                //                     className="primary"
                //                     icon={<SendOutlined rev={undefined} />}
                //                 >
                //                     Отправить на согласование
                //                 </Button>
                //             </Popconfirm>
                //         </Col>
                //     ) : (
                //         ""
                //     )}
                //     {actionStatus
                //         .get(props.statusApplication.id as StatusApplication)
                //         ?.access.includes("reApprove") ? (
                //         <Col>
                //             <Popconfirm
                //                 title="Отправить заявку на пересогласование?"
                //                 onConfirm={() => props.reApproveClick()}
                //                 // okText="Yes"
                //             >
                //                 <Button
                //                     disabled={props.loading}
                //                     key="reApprove"
                //                     className="primary"
                //                     icon={<ReloadOutlined rev={undefined} />}
                //                 >
                //                     Пересогласовать
                //                 </Button>
                //             </Popconfirm>
                //         </Col>
                //     ) : (
                //         ""
                //     )}
                // </Row>
            }
        >
            <Spin spinning={props.loading} delay={300}>
                <Tabs
                    className="ApplicationComponent__tabs"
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
