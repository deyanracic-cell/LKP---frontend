/* eslint-disable */

import { FC, useEffect, useMemo, useRef } from "react"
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
    FormInstance,
} from "antd"
import { getColumnSearchProps } from "modules/utils"
import {
    actionStatus,
    DateFormat,
    IValue,
    IWaresLists,
    StatusApplication,
} from "types"
import { ReactComponent as ExcelIcon } from "icons/btn-excel.svg"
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
import {
    beforeUploadExcel,
    excelMimeTypes,
    onChangeUpload,
} from "containers/main/excel"
import { AttachmentsContainer } from "containers/services/priceChange/application/attachments"
import { priceChangeApi } from "api/priceChange/api"
import { VList } from "virtuallist-antd"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { PageHeader } from "@ant-design/pro-layout"
import { IApplicationsApi } from "api/priceChange/types"
import { useVh } from "hooks/useVh"
import { uuidv4 } from "modules/undersupply"
import "./styles.css"

interface IApplicationComponentProps {
    isLoading: boolean
    closeModal: () => void
    data: IWaresLists[]
    applyParameters: (
        status: string,
        funcAfter?: (applicationId: IApplicationsApi[]) => void
    ) => void
    waresGroup?: string
    activeWares: boolean
    setActiveWares: (activeWares: boolean) => void
    form: FormInstance
    getColumnsAdd: (regions: IValue[], approvalPosition: string[]) => any
    regions: IValue[]
    openCommentModal: (
        rowIndex: number,
        regId: string,
        text: string,
        recordId: string
    ) => void
    historyClick: (record: IWaresLists) => any
    titleApplication: string
    uploadExcel: any
    approvalPositions: string[]
    handleClickDownloadExcel: () => void
    reApproveClick: () => void
    sendToApproveClick: () => void
    cancelFormationClick: () => void
    statusApplication: IValue
    groupClick: () => void
    editApplicationId: string
    baseDocument: IValue
    confirmSearch: (value: string, field: string) => void
    activeKey: string
    setActiveKey: (activeKey: string) => void
}

export const ApplicationComponent: FC<IApplicationComponentProps> = (props) => {
    const { data: directions } =
        priceChangeApi.endpoints.getDirections.useQuery()
    const vh30 = useVh(0.3)
    const needVirtual = (props?.data ?? []).length >= 100
    const vidRef = useRef(`virtual-application-table-${uuidv4()}`)

    useEffect(() => {
        if (directions?.length) {
            props.form.setFieldsValue({ direction: directions[0].value })
        }
    }, [directions, props.form])

    const columns = [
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
            width: 60,
        },
        {
            title: (
                <p className="ApplicationComponent__tableTitle">Номенклатура</p>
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
                        <p className="ApplicationComponent__tableTitle">Код</p>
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
                    width: 300,
                    ellipsis: true,
                    onCell: () => ({
                        style: { width: 300, minWidth: 300, maxWidth: 300 },
                    }),
                    ...getColumnSearchProps("name", "по наименованию"),
                    render: (name: string, record: IWaresLists) => {
                        return (
                            <Row align="middle" wrap={false}>
                                <Col>
                                    {record.warning ? (
                                        <Button
                                            className="ApplicationComponent__btnWarning"
                                            type="link"
                                            size="small"
                                            title="Подробнее об ошибке"
                                            style={{ padding: 0 }}
                                            icon={
                                                <WarningTwoTone
                                                    twoToneColor={
                                                        "var(--COLOR-ITEMS-SECOND)"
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
                                <Col style={{ textAlign: "start" }}>
                                    <span style={{ whiteSpace: "initial" }}>
                                        {name}
                                    </span>
                                </Col>
                                <Col flex="auto" style={{ textAlign: "right" }}>
                                    <Button
                                        className="ApplicationComponent__btnEditApplication"
                                        type="link"
                                        size="small"
                                        title="История изменения цены"
                                        style={{ padding: 0 }}
                                        icon={
                                            <InfoCircleOutlined
                                                style={{
                                                    color: "var(--COLOR_ITEMS-FIRST)",
                                                }}
                                                rev={undefined}
                                            />
                                        }
                                        onClick={(event) => {
                                            event.stopPropagation()
                                            props.historyClick(record)
                                        }}
                                    />
                                </Col>
                            </Row>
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
                    onCell: () => ({
                        style: { width: 150, minWidth: 150, maxWidth: 150 },
                    }),
                    render: (text: string) => (
                        <div
                            style={{
                                whiteSpace: "normal",
                                wordBreak: "break-word",
                            }}
                        >
                            {text}
                        </div>
                    ),
                },
            ],

            ...getColumnSearchProps(
                "",
                "по ШК/Артикулу",
                props.confirmSearch,
                undefined,
                <Button
                    type="dashed"
                    className="ApplicationComponent__searchDashed"
                >
                    <SearchOutlined
                        style={{ fontSize: "18px" }}
                        rev={undefined}
                    />
                </Button>
            ),
        },

        ...props.getColumnsAdd(props.regions, props.approvalPositions),
    ]

    const components = useMemo(
        () =>
            needVirtual
                ? VList({
                      height: vh30,
                      vid: vidRef.current,
                      resetTopWhenDataChange: true,
                  })
                : undefined,
        [needVirtual, vh30]
    )

    const items = [
        {
            label: <p className="ApplicationComponent__tabTitle">Основное</p>,
            key: "main",
            children: (
                <Form
                    form={props.form}
                    layout="inline"
                    size="small"
                    initialValues={{ direction: directions?.[0]?.value ?? "" }}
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
                            ?.access.includes("group") && (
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
                        )}
                    </div>
                    {props.baseDocument?.id && (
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
                    )}
                    <Table
                        id="application-wares-table ApplicationComponent__table"
                        className="ApplicationComponent__table"
                        //@ts-ignore
                        columns={columns}
                        dataSource={props.data}
                        rowKey={(record, index) =>
                            `${record.id ?? "noid"}_${index}`
                        }
                        bordered
                        size="small"
                        pagination={false}
                        tableLayout="fixed"
                        scroll={{ x: "max-content", y: vh30 }}
                        components={components}
                        sticky={false}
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
                        style={{ width: "100%" }}
                        rules={[{ required: true, message: "" }]}
                    >
                        <Input className="ApplicationComponent__commentValue" />
                    </Form.Item>
                </Form>
            ),
        },
    ]

    items.push({
        label: <p className="ApplicationComponent__tabTitle">Вложения</p>,
        key: "attachments",
        children: (
            <AttachmentsContainer applicationId={props.editApplicationId} />
        ),
    })

    return (
        <PageHeader
            className="ApplicationComponent"
            title={
                <div className="ApplicationComponent__headerContainer">
                    <TitleModal text={props.titleApplication} />
                    <div className="ApplicationComponent__headerBtns">
                        {actionStatus
                            .get(
                                props.statusApplication.id as StatusApplication
                            )
                            ?.access.includes("upload") && (
                            <Upload
                                accept={excelMimeTypes.toString()}
                                customRequest={props.uploadExcel}
                                beforeUpload={beforeUploadExcel}
                                onChange={onChangeUpload}
                                showUploadList={false}
                            >
                                <ButtonIcon
                                    disabled={props.isLoading}
                                    key="upload"
                                    title="Загрузить"
                                    className="upload"
                                    icon={<ExcelIcon />}
                                />
                            </Upload>
                        )}
                        {actionStatus
                            .get(
                                props.statusApplication.id as StatusApplication
                            )
                            ?.access.includes("download") && (
                            <ButtonIcon
                                disabled={props.isLoading}
                                key="download"
                                title="Загрузить"
                                className="upload"
                                icon={<ExcelIcon />}
                                onClick={(e) => {
                                    props.handleClickDownloadExcel()
                                }}
                            />
                        )}
                    </div>
                </div>
            }
            footer={
                <Row
                    className="ApplicationComponent__footer"
                    gutter={12}
                    justify="center"
                    style={{ marginRight: 0, marginLeft: 0, width: "100%" }}
                >
                    <Col>
                        <ButtonDashed
                            text="Отмена"
                            onClick={props.closeModal}
                            key="cancel"
                            disabled={props.isLoading}
                        />
                    </Col>
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("save") && (
                        <Col>
                            <BaseButton
                                key="save"
                                text="Записать и закрыть"
                                disabled={props.isLoading}
                                onClick={() =>
                                    props.applyParameters(
                                        StatusApplication.formation
                                    )
                                }
                                type="button"
                            />
                        </Col>
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("formation") && (
                        <Col>
                            <BaseButton
                                key="formation"
                                text="Сформировать заявку"
                                disabled={props.isLoading}
                                onClick={() =>
                                    props.applyParameters(
                                        StatusApplication.formed,
                                        (
                                            applicationList: IApplicationsApi[]
                                        ) => {
                                            if (
                                                !applicationList ||
                                                applicationList.length === 0
                                            ) {
                                                return
                                            }

                                            Modal.confirm({
                                                title: (
                                                    <div>
                                                        {applicationList.map(
                                                            (
                                                                el: IApplicationsApi
                                                            ) => (
                                                                <p
                                                                    key={el.id}
                                                                    style={{
                                                                        fontWeight: 500,
                                                                    }}
                                                                >
                                                                    Создана
                                                                    заявка{" "}
                                                                    {el.name}.{" "}
                                                                    <br />
                                                                    Номер
                                                                    заявки:{" "}
                                                                    {
                                                                        el.number
                                                                    }{" "}
                                                                    от{" "}
                                                                    {dayjs(
                                                                        el.date,
                                                                        DateFormat.toStringYYY
                                                                    ).format(
                                                                        "DD.MM.YYYY"
                                                                    )}
                                                                    . <br />
                                                                    Статус:{" "}
                                                                    {el?.status
                                                                        ?.value ||
                                                                        ""}
                                                                </p>
                                                            )
                                                        )}
                                                    </div>
                                                ),
                                                className:
                                                    "ModalShowCreatingApplication",
                                                icon: null,
                                                okText: "ОК",
                                                okButtonProps: {
                                                    type: "primary",
                                                },
                                                cancelButtonProps: {
                                                    style: { display: "none" },
                                                },
                                                centered: true,
                                                closable: false,
                                                maskClosable: false,
                                                keyboard: false,
                                                onOk() {},
                                            })
                                        }
                                    )
                                }
                                type="button"
                            />
                        </Col>
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("saveReApprove") && (
                        <Col>
                            <BaseButton
                                disabled={props.isLoading}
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
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("cancelFormation") && (
                        <Col>
                            <ButtonDashed
                                disabled={props.isLoading}
                                key="cancelFormation"
                                text="Отменить формирование заявки"
                                onClick={props.cancelFormationClick}
                            />
                        </Col>
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("sendToApprove") && (
                        <Col>
                            <Popconfirm
                                title="Дальнейшее изменение заявки будет невозможно. Продолжить?"
                                onConfirm={props.sendToApproveClick}
                            >
                                <BaseButton
                                    disabled={props.isLoading}
                                    key="sendToApprove"
                                    text="Отправить на согласование"
                                    type="button"
                                />
                            </Popconfirm>
                        </Col>
                    )}
                    {actionStatus
                        .get(props.statusApplication.id as StatusApplication)
                        ?.access.includes("reApprove") && (
                        <Col>
                            <Popconfirm
                                title="Отправить заявку на пересогласование?"
                                onConfirm={() => props.reApproveClick()}
                            >
                                <BaseButton
                                    disabled={props.isLoading}
                                    key="reApprove"
                                    text="Пересогласовать"
                                    type="button"
                                />
                            </Popconfirm>
                        </Col>
                    )}
                </Row>
            }
        >
            <Spin spinning={props.isLoading} delay={300}>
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
                />
            </Spin>
        </PageHeader>
    )
}
