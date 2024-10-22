import { Modal, Button, Select, Form, DatePicker, Spin, Space } from 'antd'
import { DateFormat, IOutsourcingApplicationRowAddComponentProps } from 'types'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import dayjs, { Dayjs } from 'dayjs'
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'

export const OutsourcingApplicationRowAddComponent: React.FC<
    IOutsourcingApplicationRowAddComponentProps
> = (props) => {
    return (
        <Modal
            className="modal application-add-employee"
            width="50%"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={`${props.addRowRecord.shop}: ${props.addRowRecord.direction}, ${props.addRowRecord.typeWork}`}
            open={props.visible}
            onCancel={props.close}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button className="red" key={'close'} onClick={props.close}>
                        <Space>
                            <ButtonCancelWhiteIcon />
                            Отмена
                        </Space>
                    </Button>
                    <Button
                        className="primary"
                        disabled={props.loading || props.isDisabledBtnSendEmployees}
                        key={'save'}
                        onClick={() => {props.applyParameters()}}
                    >
                        <Space>
                            <ButtonOkWhiteIcon />
                            Сохранить
                        </Space>
                    </Button>
                </Space>
            }
        >
            <Form form={props.form} layout="horizontal" size="small">
                <Spin spinning={props.loading} delay={300}>
                    <Form.List
                        name="employees"
                        initialValue={
                            [
                                {
                                    employee: null,
                                    date: null,
                                },
                            ] as any
                        }
                    >
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map((field) => (
                                    <Space
                                        key={field.key + 'dvs'}
                                        align="baseline"
                                        style={{
                                            width: '100%',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        <Form.Item
                                            // {...field}
                                            label="Сотрудник"
                                            name={[field.name, 'employee']}
                                            rules={[
                                                { required: true, message: '' },
                                            ]}
                                        >
                                            <Select
                                                onChange={(value) => {
                                                    const [dateStart, dateEnd] =
                                                        props.form.getFieldValue(
                                                            [
                                                                'employees',
                                                                field.name,
                                                                'date',
                                                            ]
                                                        ) || [null, null]
                                                    props.changeTableEmployee(
                                                        field.name,
                                                        value,
                                                        dateStart?.format(
                                                            'DD.MM.YYYY'
                                                        ),
                                                        dateEnd?.format(
                                                            'DD.MM.YYYY'
                                                        ),
                                                        props.addRowRecord
                                                            .guidStringTask
                                                    )
                                                }}
                                                showSearch
                                                placeholder="Выберите сотрудника"
                                                optionFilterProp="children"
                                                allowClear={true}
                                                filterOption={(input, option) =>
                                                    (option?.label ?? '')
                                                        .toLowerCase()
                                                        .includes(
                                                            input.toLowerCase()
                                                        )
                                                }
                                                options={props.listEmployees.map(
                                                    (e) => ({
                                                        value: e.employeeGuid,
                                                        label: e.employee,
                                                    })
                                                )}
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            // {...field}
                                            label="Период работ"
                                            name={[field.name, 'date']}
                                            rules={[
                                                { required: true, message: '' },
                                            ]}
                                        >
                                            <DatePicker.RangePicker
                                                onChange={(_, dateStrings) => {
                                                    const employeeGuid =
                                                        props.form.getFieldValue(
                                                            [
                                                                'employees',
                                                                field.name,
                                                                'employee',
                                                            ]
                                                        )
                                                    props.changeTableEmployee(
                                                        field.name,
                                                        employeeGuid,
                                                        dateStrings[0],
                                                        dateStrings[1],
                                                        props.addRowRecord
                                                            .guidStringTask
                                                    )
                                                }}
                                                className="range-picker"
                                                format="DD.MM.YYYY"
                                                size="small"
                                                locale={locale}
                                                style={{ width: '100%' }}
                                                // @ts-ignore
                                                getPopupContainer={(trigger) =>
                                                    trigger.parentElement
                                                }
                                                disabledDate={(
                                                    currentDate: Dayjs
                                                ) => {
                                                    return (
                                                        dayjs().isAfter(
                                                            currentDate,
                                                            'day'
                                                        ) ||
                                                        !currentDate.isBetween(
                                                            dayjs(
                                                                props
                                                                    .stateOutsourcing
                                                                    .period
                                                                    .startDate,
                                                                DateFormat.toStringDDDot
                                                            ),
                                                            dayjs(
                                                                props
                                                                    .stateOutsourcing
                                                                    .period
                                                                    .endDate,
                                                                DateFormat.toStringDDDot
                                                            ),
                                                            'days',
                                                            '[]'
                                                        )
                                                    )
                                                }}
                                            />
                                        </Form.Item>
                                        {fields.length > 1 ? (
                                            <MinusCircleOutlined
                                                onClick={() => {
                                                    props.deleteEmployeeByIndex(
                                                        field.name
                                                    )
                                                    remove(field.name)
                                                }}
                                                rev={undefined}
                                            />
                                        ) : null}
                                    </Space>
                                ))}

                                <Form.Item>
                                    <Button
                                        type="dashed"
                                        onClick={() => add()}
                                        block
                                        icon={<PlusOutlined rev={undefined} />}
                                    >
                                        Добавить сотрудника
                                    </Button>
                                </Form.Item>
                            </>
                        )}
                    </Form.List>
                </Spin>
            </Form>
        </Modal>
    )
}
