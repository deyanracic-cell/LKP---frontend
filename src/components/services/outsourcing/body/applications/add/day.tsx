import {
    Modal,
    Button,
    Select,
    Form,
    DatePicker,
    Spin,
    Space,
    Input,
    TimePicker,
    Table,
    Row,
} from 'antd'
import { IOutsourcingApplicationDayAddComponentProps } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import dayjs from 'dayjs'
import { IOutsourcingAddDayEmployeeTableRow } from 'api/outsourcing/types'
import './styles.css'

function formEditingAvailable(
    props: IOutsourcingApplicationDayAddComponentProps
): boolean {
    if (!props.addDayRecord) return true

    return (
        new Date(props.addDayRecord.date) > new Date(Date.now() - 86400000)
    )
}

export const OutsourcingApplicationDayAddComponent: React.FC<
    IOutsourcingApplicationDayAddComponentProps
> = (props) => {
    function getColumns() {
        const commonColumns = [
            {
                title: 'Период',
                dataIndex: 'startTime',
                align: 'center',
                width: 80,
                render: (
                    startTime: string,
                    record: IOutsourcingAddDayEmployeeTableRow,
                    index: number
                ) => {
                    return (
                        <TimePicker.RangePicker
                            style={{ width: 150 }}
                            disabled={true}
                            onChange={(
                                values: any,
                                formatString: [string, string]
                            ) =>
                                props.changeTableEmployee(
                                    index,
                                    record.employeeGuid,
                                    formatString[0],
                                    formatString[1],
                                    record.guidStringTask,
                                    ''
                                )
                            }
                            format={'HH:mm'}
                            allowClear={false}
                            minuteStep={15}
                            disabledTime={(_, type?: 'start' | 'end') => {
                                const hStart = dayjs(
                                    props.addDayRecord.timeStart,
                                    'HH:mm:ss'
                                ).hour()
                                const hEnd = dayjs(
                                    props.addDayRecord.timeEnd,
                                    'HH:mm:ss'
                                ).hour()
                                // if (type === "start") {
                                //   return { disabledHours: () => [...Array(hStart).keys()] };
                                // } else {
                                return {
                                    disabledHours: () => [
                                        ...Array(hStart).keys(),
                                        ...Array.from(
                                            { length: 24 - hEnd + 1 },
                                            (n, i) => i + hEnd
                                        ),
                                    ],
                                }
                                // }
                            }}
                            value={[
                                dayjs(record.timeStart, 'HH:mm'),
                                dayjs(record.timeEnd, 'HH:mm'),
                            ]}
                        />
                    )
                },
            },
            {
                title: 'Пол',
                dataIndex: 'gender',
                align: 'center',
                width: 45,
                render: (
                    index: number
                ) => {
                    return (
                        <span>{props.addDayRecord.gender}</span>
                    )
                },
            },
            {
                title: 'Примечание',
                dataIndex: 'comment',
                align: 'left',
                width: 250,
                render: (
                    text: string,
                    record: any,
                    index: number
                ) => {
                    return (
                        <span style={{ width: '150px' }}>
                            {/* {props.addDayRecord.data.comment} */}
                            {record.comment}
                        </span>
                    )
                },
            },
            {
                title: 'Сотрудник',
                dataIndex: 'employeeGuid',
                align: 'left',
                width: 150,
                render: (
                    employeeGuid: string,
                    record: IOutsourcingAddDayEmployeeTableRow,
                    index: number
                ) => {
                    return (
                        <Form.Item
                            noStyle
                            name={['employee', record.key]}
                            // rules={[{ required: true, message: '' }]}
                        >
                            <Select
                                showSearch
                                placeholder="Выберите сотрудника"
                                optionFilterProp="children"
                                allowClear={true}
                                onChange={(employeeGuid: string) => {
                                    const employee =
                                        props.listEmployees.find(
                                            (
                                                employee
                                            ) =>
                                                employee.employeeGuid ===
                                                employeeGuid
                                        )
                                    const emp = employeeGuid ? employeeGuid : undefined
                                    props.changeTableEmployee(
                                        index,
                                        emp,
                                        record.timeStart,
                                        record.timeEnd,
                                        record.guidStringTask,
                                        employee?.employee
                                    )
                                }}
                                filterOption={(input, option) =>
                                    (option?.label ?? '')
                                        .toLowerCase()
                                        .includes(input.toLowerCase())
                                }
                                options={props.listEmployees.map((e) => ({
                                    value: e.employeeGuid,
                                    label: e.employee,
                                }))}
                            />
                        </Form.Item>
                    )
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()
    const editingAllowed = formEditingAvailable(props)

    return (
        <Modal
            className="modal application-add-day-employee"
            width="50%"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={'Планирование дня'}
            open={props.visible}
            onCancel={props.close}
            footer={null}
        >
            <Form
                labelCol={{ span: 5 }}
                form={props.form}
                layout="horizontal"
                size="small"
                disabled={!editingAllowed}
                onFinish={async (values) => {
                    return await props.applyParameters()
                }}
            >
                <Spin spinning={props.loading} delay={300}>
                    <Form.Item label="Период">
                        <Space.Compact>
                            <Form.Item name={['period', 'date']} noStyle>
                                <DatePicker disabled format="DD.MM.YYYY" />
                            </Form.Item>
                            <Form.Item name={['period', 'time']} noStyle>
                                {/* <Input style={{ width: '50%' }} placeholder="Input street" /> */}
                                <TimePicker.RangePicker
                                    style={{ width: 150 }}
                                    format={'HH:mm'}
                                    disabled
                                />
                            </Form.Item>
                        </Space.Compact>
                    </Form.Item>
                    <Form.Item name="store" label="Магазин">
                        <Input readOnly />
                    </Form.Item>
                    <Form.Item name="direction" label="Направление">
                        <Input readOnly />
                    </Form.Item>
                    <Form.Item name="typeWork" label="Вид работ">
                        <Input readOnly />
                    </Form.Item>
                    <Form.Item label="Сотрудники">
                        <Table
                            className="add-day-employees-table"
                            id="add-day-employees-table"
                            loading={props.loading}
                            //@ts-ignore
                            columns={columns}
                            dataSource={props.tableEmployees}
                            bordered
                            pagination={false}
                            size={'small'}
                            sticky={true}
                            scroll={{ y: 300, x: 'max-content' }}
                        />
                    </Form.Item>
                    <Form.Item label="Заказано/Запланировано(ч)">
                        <Space.Compact>
                            <Form.Item name="hoursPlan" noStyle>
                                <Input style={{ width: 120 }} readOnly />
                            </Form.Item>
                            <Form.Item name="hoursFact" noStyle>
                                <Input style={{ width: 120 }} readOnly />
                            </Form.Item>
                        </Space.Compact>
                    </Form.Item>
                    <Form.Item name="comment" label="Комментарий заказчика">
                        <Input readOnly />
                    </Form.Item>

                    <Row justify={'end'}>
                        <Button
                            className="red"
                            key={'close'}
                            disabled={props.loading}
                            size="middle"
                            onClick={props.close}
                        >
                            <Space>
                                <ButtonCancelWhiteIcon />
                                Отмена
                            </Space>
                        </Button>

                        <Button
                            className="primary"
                            key={'save'}
                            size="middle"
                            htmlType="submit"
                            style={{ marginLeft: '3px' }}
                        >
                            <Space>
                                <ButtonOkWhiteIcon />
                                Сохранить
                            </Space>
                        </Button>
                    </Row>
                </Spin>
            </Form>
        </Modal>
    )
}
