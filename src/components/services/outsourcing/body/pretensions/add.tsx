/* eslint-disable */

import {
    Modal,
    Button,
    Select,
    Form,
    DatePicker,
    Spin,
    Space,
    Input,
    Table,
    InputNumber,
    Tabs,
} from "antd"
import { ExclamationCircleOutlined } from "@ant-design/icons"
import { IOutsourcingPretensionAddComponentProps } from "types"
import locale from "antd/es/date-picker/locale/ru_RU"
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button-ok-white.svg"
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button-cancel-white.svg"
import { IOutsourcingPretensionEmployeeTableRow } from "api/outsourcing/types"
import { filterList, filterSearch } from "modules/utils"
import { OutsourcingAttachmentsContainer } from "containers/services/outsourcing/body/pretensions/attachments"

const { Option } = Select

export const OutsourcingPretensionAddComponent: React.FC<
    IOutsourcingPretensionAddComponentProps
> = (props) => {
    function getPretensionClassRow(
        record: IOutsourcingPretensionEmployeeTableRow,
        className: string
    ) {
        return record.countPretension &&
            record.countFact !== record.countPretension
            ? className
            : ""
    }
    function getColumns() {
        const commonColumns = [
            {
                title: "№",
                dataIndex: "id",
                width: 40,
            },
            {
                title: "Сотрудник",
                dataIndex: "employee",
                align: "left",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionEmployeeTableRow,
                    b: IOutsourcingPretensionEmployeeTableRow
                ) => a.employee.localeCompare(b.employee),
                filters: filterList(
                    props.dataEmployees
                        ? props.dataEmployees.data.employee
                        : null
                ),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingPretensionEmployeeTableRow
                ) => record.employee === value,
            },
            {
                title: "Направление",
                dataIndex: "direction",
                align: "left",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionEmployeeTableRow,
                    b: IOutsourcingPretensionEmployeeTableRow
                ) => a.direction.localeCompare(b.direction),
                filters: filterList(
                    props.dataEmployees
                        ? props.dataEmployees.data.direction
                        : null
                ),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingPretensionEmployeeTableRow
                ) => record.direction === value,
            },
            {
                title: "Вид работы",
                dataIndex: "typeWork",
                align: "left",
                // fixed: "left",
                sorter: (
                    a: IOutsourcingPretensionEmployeeTableRow,
                    b: IOutsourcingPretensionEmployeeTableRow
                ) => a.typeWork.localeCompare(b.typeWork),
                filters: filterList(
                    props.dataEmployees
                        ? props.dataEmployees.data.typeWork
                        : null
                ),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingPretensionEmployeeTableRow
                ) => record.typeWork === value,
            },
            {
                title: "Часы",
                dataIndex: "countFact",
                align: "right",
                width: 80,
                render: (
                    column: number,
                    record: IOutsourcingPretensionEmployeeTableRow,
                    index: number
                ) => {
                    return true ? (
                        <Form.Item>
                            <InputNumber
                                className={getPretensionClassRow(
                                    record,
                                    "pretension-hour"
                                )}
                                min={0}
                                type="number"
                                style={{ width: "100%" }}
                                value={
                                    record.countPretension
                                        ? record.countPretension
                                        : record.countFact
                                }
                                onChange={(value: number | null) =>
                                    props.onInputChangeHours(
                                        record,
                                        index,
                                        value
                                    )
                                }
                            />
                        </Form.Item>
                    ) : record.countPretension ? (
                        record.countPretension
                    ) : (
                        record.countFact
                    )
                },
            },
            {
                title: "Дата работы",
                dataIndex: "date",
                align: "left",
                sorter: (
                    a: IOutsourcingPretensionEmployeeTableRow,
                    b: IOutsourcingPretensionEmployeeTableRow
                ) => a.date.localeCompare(b.date),
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    const items = [
        {
            label: "Основное",
            key: "main",
            children: (
                <Form
                    labelCol={{ span: 3 }}
                    form={props.form}
                    layout="horizontal"
                    size="small"
                    disabled={
                        props.pretensionData
                            ? !props.pretensionData.canEdit
                            : false
                    }
                >
                    <Spin spinning={props.loading} delay={300}>
                        <Form.Item
                            name="period"
                            label="Период"
                            rules={[{ required: true, message: "" }]}
                        >
                            <DatePicker.RangePicker
                                className="range-picker"
                                format="DD.MM.YYYY"
                                onChange={props.selectionEmployeeClick}
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={(trigger) =>
                                    trigger.parentElement
                                }
                                // onChange={props.datePickerOnChangeHandler}
                            />
                        </Form.Item>
                        <Form.Item
                            name="store"
                            label="Магазин"
                            rules={[{ required: true, message: "" }]}
                        >
                            <Select
                                placeholder="Укажите магазин"
                                optionFilterProp="children"
                                allowClear={true}
                                onChange={props.selectionEmployeeClick}
                                filterOption={(
                                    input: string,
                                    option: { children: string } | undefined
                                ) =>
                                    option
                                        ? option.children
                                              .toLowerCase()
                                              .indexOf(input.toLowerCase()) >= 0
                                        : false
                                }
                            >
                                {props.listStores.map((param) => (
                                    <Option key={param.id} value={param.id}>
                                        {param.value}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>

                        {/* <Button
              // className="primary"
              // disabled={props.loading}
              key={"selectionEmployee"}
              onClick={() => props.selectionEmployeeClick()}
            >
              Подобрать сотрудников
            </Button> */}
                        <Form.Item
                            // name="comment"
                            label="Сотрудники"
                            // rules={[{ required: true, message: "" }]}
                        >
                            <Table
                                className="pretension-employees-table"
                                id="pretension-employees-table"
                                loading={props.loading}
                                //@ts-ignore
                                columns={columns}
                                dataSource={
                                    props.dataEmployees
                                        ? props.dataEmployees.data.tableContent
                                        : []
                                }
                                bordered
                                pagination={false}
                                size={"small"}
                                rowKey={"id"}
                                sticky={true}
                                scroll={{ y: 300, x: "max-content" }}
                                rowClassName={(record, index) =>
                                    getPretensionClassRow(
                                        record,
                                        "ant-table-row-selected"
                                    )
                                }
                            />
                        </Form.Item>
                        <Form.Item
                            name="comment"
                            label="Комментарий"
                            // rules={[{ required: true, message: "" }]}
                        >
                            <Input />
                        </Form.Item>
                    </Spin>
                </Form>
            ),
        },
    ]
    items.push({
        label: "Вложения",
        key: "attachments",
        children: <OutsourcingAttachmentsContainer />,
    })

    return (
        <Modal
            className="modal add-pretension"
            width={"60%"}
            // bodyStyle={{ overflowY: "auto" }}
            styles={{ body: { overflowY: "auto" } }}
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={
                props.title ? props.title : "Претензия по отработанным часам"
            }
            open={props.visible}
            onCancel={props.close}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button className="red" key={"close"} onClick={props.close}>
                        <Space>
                            <ButtonCancelWhiteIcon />
                            Отмена
                        </Space>
                    </Button>
                    {!props.editPretensionId ||
                    props.pretensionData?.canEdit ? (
                        <Button
                            className="primary"
                            disabled={props.loading}
                            key={"save"}
                            onClick={() => props.applyParameters()}
                        >
                            <Space>
                                <ButtonOkWhiteIcon />
                                Сохранить
                            </Space>
                        </Button>
                    ) : (
                        ""
                    )}
                    {!props.editPretensionId ||
                    props.pretensionData?.canSendToApprove ? (
                        <Button
                            className="green"
                            disabled={props.loading}
                            key={"approve"}
                            onClick={() => props.applyParameters(true)}
                        >
                            <Space>
                                <ButtonOkWhiteIcon />
                                Сохранить и отправить на согласование
                            </Space>
                        </Button>
                    ) : (
                        ""
                    )}
                </Space>
            }
        >
            <Spin spinning={props.loading} delay={300}>
                <Tabs
                    activeKey={props.activeKey}
                    items={items}
                    onTabClick={(key: string, event: any) => {
                        if (key === "attachments" && !props.editPretensionId) {
                            Modal.confirm({
                                title: "Перед добавлением вложений необходимо сохранить претензию. Сохранить?",
                                centered: true,
                                icon: (
                                    <ExclamationCircleOutlined
                                        rev={undefined}
                                    />
                                ),
                                onOk() {
                                    props.applyParameters(false, () =>
                                        props.setActiveKey(key)
                                    )
                                },
                            })
                        } else {
                            props.setActiveKey(key)
                        }
                    }}
                ></Tabs>
            </Spin>
        </Modal>
    )
}
