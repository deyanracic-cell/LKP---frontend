/* eslint-disable */

import "../styles.css"
import "./styles.css"
import {
    Button,
    DatePicker,
    Popconfirm,
    Space,
    Spin,
    Table,
    Tag,
    Tooltip,
} from "antd"
import { DateFormat, ITableScheduleAppProps } from "types"
import locale from "antd/es/date-picker/locale/ru_RU"
import {
    LoadingOutlined,
    EditOutlined,
    SendOutlined,
    DeleteOutlined,
} from "@ant-design/icons"
import {
    COLOR_GREEN_BUTTON,
    COLOR_PRIMARY_BUTTON,
    COLOR_RED_BUTTON,
} from "const/constants"
import { getColumnSearchProps } from "modules/utils"
import { SelectAuthor } from "./selectAuthor"
import { SelectStatuses } from "./selectStatuses"
import {
    IApplicationsResponse,
    IScheduleTableStatus,
} from "api/scheduleDelivery/types"
import React, { Fragment } from "react"

export const TableScheduleApplication: React.FC<ITableScheduleAppProps> = (
    props
) => {
    const antIcon = (
        <LoadingOutlined style={{ fontSize: 12 }} spin rev={undefined} />
    )

    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <p className="scheduleDelivery__headerTitle">
                        Наименование
                    </p>
                ),
                dataIndex: "number",
                align: "left",
                width: 156,
                sorter: (a: { number: number }, b: { number: number }) =>
                    a.number - b.number,
                render: (number: number, record: IApplicationsResponse) => (
                    <Button
                        type="link"
                        onClick={() => {
                            props.scheduleApplicationInfo(
                                record.sdApplicationId,
                                record.number,
                                <Tooltip
                                    placement="topLeft"
                                    title={record.commentStatus}
                                >
                                    <Tag className={record.status.class}>
                                        {record.status.value}
                                    </Tag>
                                </Tooltip>,
                                record.needApprovalSupplier
                            )
                        }}
                    >
                        <p className="scheduleDelivery__cellText scheduleDelivery__cellText_active">
                            Заявка №{number}
                        </p>
                    </Button>
                ),
                ...getColumnSearchProps("number", "Заявок"),
            },
            {
                title: (
                    <DatePicker.RangePicker
                        className="range-picker"
                        format={DateFormat.toStringDDDot}
                        size="small"
                        // style={{ width: "89%" }}
                        locale={locale}
                        allowClear={false}
                        onChange={props.datePickerOnChangeHandler}
                        defaultValue={[
                            props.newStartDate.dayjs,
                            props.newEndDate.dayjs,
                        ]}
                        suffixIcon={
                            <Spin
                                style={{ marginLeft: "4px" }}
                                indicator={antIcon}
                                spinning={props.spinDate}
                            />
                        }
                    />
                ),
                width: 171,
                dataIndex: "date",
                align: "left",
                render: (date: string) => (
                    <p className="scheduleDelivery__cellText">{date}</p>
                ),
            },
            {
                title: (
                    <SelectStatuses
                        statusParamsValue={props.statusParamsValue}
                        statusOnChange={props.statusOnChange}
                        spin={props.spinStatus}
                    />
                ),
                dataIndex: "status",
                align: "left",
                width: 121,
                render: (
                    status: IScheduleTableStatus,
                    record: IApplicationsResponse
                ) => (
                    <Tooltip placement="topLeft" title={record.commentStatus}>
                        <Tag
                            className={`${status.class} scheduleDelivery__cellText`}
                        >
                            {status.value}
                        </Tag>
                    </Tooltip>
                ),
            },
            {
                title: (
                    <SelectAuthor
                        fromParamsValue={props.fromParamsValue}
                        fromOnChange={props.fromOnChange}
                        spin={props.spinFrom}
                        user={props.user}
                    />
                ),
                dataIndex: "author",
                align: "left",
                render: (author: string) => (
                    <p className="scheduleDelivery__cellText">{author}</p>
                ),
            },
            {
                title: (
                    <p className="scheduleDelivery__headerTitle">
                        Комментарий к заявке
                    </p>
                ),
                dataIndex: "comment",
                align: "left",
                sorter: (a: IApplicationsResponse, b: IApplicationsResponse) =>
                    a.comment.localeCompare(b.comment),
                ...getColumnSearchProps("comment", "по комментарию"),
                render: (comment: string) => (
                    <p className="scheduleDelivery__cellText">{comment}</p>
                ),
            },
            {
                title: (
                    <p className="scheduleDelivery__headerTitle">
                        Комментарий при согласовании
                    </p>
                ),
                dataIndex: "commentStatus",
                align: "left",
                sorter: (a: IApplicationsResponse, b: IApplicationsResponse) =>
                    a.commentStatus.localeCompare(b.commentStatus),
                ...getColumnSearchProps(
                    "commentStatus",
                    "по причинам отклонения"
                ),
                render: (commentStatus: string) => (
                    <p className="scheduleDelivery__cellText">
                        {commentStatus}
                    </p>
                ),
            },
            {
                title: "",
                dataIndex: "status",
                align: "left",
                fixed: "right",
                width: 150,
                render: (
                    status: IScheduleTableStatus,
                    record: IApplicationsResponse
                ) => (
                    <Fragment key={"action" + record.key}>
                        {status.editable && record.authorIsSupplier ? (
                            <Space size={2} direction="horizontal">
                                <Tooltip title="Редактировать заявку">
                                    <Button
                                        className="button-action"
                                        icon={<EditOutlined rev={undefined} />}
                                        style={{
                                            backgroundColor: COLOR_GREEN_BUTTON,
                                            color: "white",
                                        }}
                                        // ghost={true}
                                        shape="circle"
                                        onClick={() => {
                                            props.scheduleApplicationEditData(
                                                record.sdApplicationId,
                                                record.number,
                                                record.comment
                                            )
                                        }}
                                    />
                                </Tooltip>
                                <Tooltip title="Отправить заявку на согласование">
                                    <Popconfirm
                                        title="Отправить заявку на согласование?"
                                        okText="Да"
                                        cancelText="Отмена"
                                        onConfirm={() => {
                                            props.sendSheduleApplication(
                                                record.sdApplicationId
                                            )
                                        }}
                                    >
                                        <Button
                                            className="button-action"
                                            icon={
                                                <SendOutlined rev={undefined} />
                                            }
                                            style={{
                                                backgroundColor:
                                                    COLOR_PRIMARY_BUTTON,
                                                color: "white",
                                            }}
                                            // ghost={true}
                                            shape="circle"
                                        />
                                    </Popconfirm>
                                </Tooltip>
                                <Tooltip title="">
                                    <Popconfirm
                                        title="Удалить заявку?"
                                        okText="Да"
                                        cancelText="Отмена"
                                        onConfirm={() => {
                                            props.deleteSheduleApplication(
                                                record.sdApplicationId
                                            )
                                        }}
                                    >
                                        <Button
                                            className="button-action"
                                            icon={
                                                <DeleteOutlined
                                                    rev={undefined}
                                                />
                                            }
                                            style={{
                                                backgroundColor:
                                                    COLOR_RED_BUTTON,
                                                color: "white",
                                            }}
                                            // ghost={true}
                                            shape="circle"
                                        />
                                    </Popconfirm>
                                </Tooltip>
                            </Space>
                        ) : (
                            ""
                        )}
                    </Fragment>
                ),
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            id="application-table"
            class="application-table TableScheduleApplication"
            loading={props.loading}
            //@ts-ignore
            columns={columns}
            dataSource={props.tableContent}
            bordered
            size="small"
            pagination={{
                position: ["bottomRight"],
                responsive: true,
                hideOnSinglePage: true,
                onShowSizeChange: (current, size) => props.setPageSize(size),
                pageSize: props.pageSize,
                size: "small",
            }}
            rowClassName={(record, index) =>
                record.isTemporarySchedule ? " temporarySchedule" : ""
            }
        />
    )
}
