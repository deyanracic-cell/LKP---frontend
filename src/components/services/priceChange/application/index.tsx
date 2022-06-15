import React from 'react'
import { Button, ConfigProvider, Form, Modal, Radio, Space, Spin, Table, Input, DatePicker, Switch, Tooltip, InputNumber } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { noWrapTitle } from 'modules/utils'
import { IApplicationProps, IWaresLists } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import { ReactComponent as ButtonDeleteIcon } from 'icons/delete.svg'
import { CheckOutlined} from '@ant-design/icons'
import locale from 'antd/es/date-picker/locale/ru_RU'
import moment, { Moment } from 'moment'

export const ApplicationComponent: React.FC<IApplicationProps> = (props: IApplicationProps) => {
    function nameNewPriceCommon(id: string){
        return 'priceCommon_' + id
    }
    function check(prevValues:any, currentValues:any , record: IWaresLists){
       const name = nameNewPriceCommon(record.id)
        return prevValues[name] && currentValues[name] && prevValues[name] !== currentValues[name]
    }

    const countPerCommon = (record: IWaresLists) => {
      const newPrice = props.form.getFieldValue(nameNewPriceCommon(record.id))
      return newPrice && record.lastPriceCommon ? Number(newPrice/record.lastPriceCommon*100-100).toFixed(2) : '';
    };

    const countPerYear = (record: IWaresLists) => {
      const newPrice = props.form.getFieldValue(nameNewPriceCommon(record.id))
      return newPrice && record.yearPriceCommon ? Number(newPrice/record.yearPriceCommon*100-100).toFixed(2) : '';
    };

    const onInputChange = (key:string, index: number) => {
    };

    function getColumns() {
        const commonColumns = [
            {
                title: 'Группа прайса',
                dataIndex: 'group',
                key: 'group',
                align: 'left',
            },
            {
                title: "Номенклатура",
                children: [
                    {
                        title: 
                        <Tooltip title="Показывать только активную номенклатуру" key="disabled">
                            <Space>
                            <Switch
                            defaultChecked={props.activeWares} onChange={props.setActiveWares}
                             />Активные</Space>
                        </Tooltip>,
                        dataIndex: 'activity',
                        key: 'activity',
                        align: 'center',
                        render: (activity: boolean) => {
                            return activity ? <CheckOutlined style={{color: 'green',}}/> : <ButtonDeleteIcon/>
                        }
                    },
                    {
                        title: noWrapTitle('Код'),
                        dataIndex: 'code',
                        key: 'code',
                        align: 'left',
                    },
                    {
                        title: noWrapTitle('Наименование'),
                        dataIndex: 'name',
                        key: 'name',
                        align: 'left',
                    },
                    {
                        title: noWrapTitle('Производитель'),
                        dataIndex: 'producer',
                        key: 'producer',
                        align: 'left',
                    },

                ]
            },
            {
                title: "Общая цена",
                children: [
                    {
                        title: noWrapTitle('Последние изменения'),
                        children: [
                            {
                                title: noWrapTitle('Цена (текущая)'),
                                dataIndex: 'lastPriceCommon',
                                key: 'lastPriceCommon',
                                align: 'right',
                            },
                            {
                                title: noWrapTitle('Дата'),
                                dataIndex: 'lastDateCommon',
                                key: 'lastDateCommon',
                                align: 'left',
                            },

                        ]
                    },
                    {
                        title: noWrapTitle('Новая цена'),
                        dataIndex: 'newPriceCommon',
                        key: 'newPriceCommon',
                        align: 'right',
                        render: (newPriceCommon: number, record: IWaresLists, index: number) => {
                            return <Form.Item name={nameNewPriceCommon(record.id)}>
                                <InputNumber defaultValue={newPriceCommon}/> 
                            </Form.Item>
                            // return <InputNumber value={newPriceCommon} onChange={()=>onInputChange("newPriceCommon", index)} />
                        }
                    },
                    {
                        title: noWrapTitle('Комментарий'),
                        dataIndex: 'comment',
                        key: 'comment',
                        align: 'right',
                    },
                    {
                        title: <span style={{whiteSpace: "nowrap"}}>Цена на <br/> начало года</span>,
                        dataIndex: 'yearPriceCommon',
                        key: 'yearPriceCommon',
                        align: 'right',
                    },

                ]
            },
            {
                title: noWrapTitle('Процент изменения цены'),
                children: [
                    {
                        title: noWrapTitle('от текущей'),
                        dataIndex: 'id',
                        key: 'id',
                        align: 'right',
                        render: (id: string, record: IWaresLists) => {
                            return <Form.Item 
                            shouldUpdate={(prevValues, currentValues)=> check(prevValues, currentValues, record)}>
                            {() => {
                              return countPerCommon(record);
                            }}
                            </Form.Item>
                        }
                    },
                    {
                        title: noWrapTitle('от начала года'),
                        dataIndex: 'newPerYear',
                        key: 'newPerYear',
                        align: 'right',
                        render: (id: string, record: IWaresLists) => {
                            return <Form.Item 
                            shouldUpdate={(prevValues, currentValues)=> check(prevValues, currentValues, record)}>
                            {() => {
                              return countPerYear(record);
                            }}
                            </Form.Item>
                        }
                    },
                ]
            }
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        
        <Modal
            className="modal"
            width="calc(90vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title="Заявка на изменение цен прайса"
            visible={props.visible}
            onCancel={props.closeModal}
            footer={
                <div>
                    <Button className="red" onClick={props.closeModal}>
                        <ButtonCancelWhiteIcon />
                        <span
                            style={{
                                marginLeft: '10px',
                            }}
                        >
                            Отмена
                        </span>
                    </Button>

                    <Button
                        className="green"
                        // onClick={() => props.applyApproval()}
                    >
                        <ButtonOkWhiteIcon />
                        <span
                            style={{
                                marginLeft: '10px',
                            }}
                        >
                            Подтвердить
                        </span>
                    </Button>
                </div>
            }
        >
            <Spin spinning={props.loading} delay={300}>
                <Form
                    labelCol={{ span: 7 }}
                    form={props.form}
                    layout="inline"
                    size="small"
                >
                    <Form.Item
                        name="formats"
                        label="Заявка в"
                    labelCol={{ span: 7 }}
                        rules={[{ required: true, message: '' }]}
                    >
                        <Radio.Group
                            // className="ant-page-header-heading-title"
                            options={props.formats}
                            // onChange={handleChangeTagsPeriod}
                            // value={selectedTags}
                            optionType="button"
                        />

                    </Form.Item>
                    <Form.Item
                        name="price"
                        label="Прайс-лист"
                        labelCol={{ span: 10 }}
                        // rules={[{ required: true, message: '' }]}
                    >
                        <Input defaultValue={props.waresGroup} readOnly/>

                    </Form.Item>
                    <Form.Item name="dateFrom" label="Применить с"
                        labelCol={{ span: 10 }}
                        rules={[{ required: true, message: '' }]}
                        >
                        <DatePicker
                            format="DD.MM.YYYY"
                            size="small"
                            // style={{ width: '100%' }}
                            locale={locale}
                            disabledDate={(currentDate: Moment) => {
                                return currentDate < moment().startOf('day')
                            }}
                        />
                    </Form.Item>
                    <Form.Item name="status" label="Статус заявки"
                        labelCol={{ span: 13 }}
                        // rules={[{ required: true, message: '' }]}
                        >
                            ЧТо-то сделать
                    </Form.Item>
                <ConfigProvider locale={ruRU}>
                    <Table
                        id="application-wares-table"
                        loading={props.loading}
                        //@ts-ignore
                        columns={columns}
                        dataSource={props.data}
                        bordered
                        size={'small'}
                        pagination={false}
                        sticky={true}
                    />
                </ConfigProvider>
                    
                </Form>
            </Spin>
        </Modal>
    )
}
