import 'antd/dist/antd.css'
import '../styles.css'
import { Button, Form, Input, Modal, Radio, Select, Spin, TimePicker} from 'antd'
import {  ModalChangeApplicationFormPropsType } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { arrWeeksDay } from 'modules/weeksday'
import { Fragment } from 'react'

const { Option } = Select
const { TextArea } = Input
const weeksday = arrWeeksDay()

export default function ModalChangeApplicationForm(props: ModalChangeApplicationFormPropsType) {
    return (
        <Modal
            className="modal"
            width="700px"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title={props.commanModalMode ? "Добавить общий график  поставки" : "Добавить график  поставки на индивидуальных условиях"}
            visible={props.visible}
            onCancel={() => {
                props.setVisible(false)
                props.setDefaultParameters()
            }}
            footer={
                <div>
                    <Button className="red"
                        onClick={() => {
                            props.setVisible(false)
                            props.setDefaultParameters()
                        }}
                    ><ButtonCancelWhiteIcon /><span style={{verticalAlign: "text-bottom", marginLeft:"10px"}}>Отмена</span></Button>
                    <Button className="primary"
                        onClick={() => {
                            props.applyParameters()
                        }}
                    ><ButtonOkWhiteIcon /><span style={{verticalAlign: "text-bottom", marginLeft:"10px"}}>Сохранить</span></Button>
                    <Button className="green"
                        onClick={() => {
                            props.applyParameters()
                        }}
                    ><ButtonOkWhiteIcon /><span style={{verticalAlign: "text-bottom", marginLeft:"10px"}}>Сохранить и Отправить</span></Button>
                </div>}
        >
            <Form
                labelCol={{ span: 7 }}
                form={props.form}
                layout="horizontal"
                size="small"
                // hideRequiredMark
                initialValues={{
                    formats: props.stateSchedule.availableFormats.map((param) => (param.id)),
                    cities: props.stateSchedule.availableCities.map((param) => (param.id)),
                    shops: props.stateSchedule.availableShops.map((param) => (param.id))
                }}
            >
            <Spin spinning={props.upsertLoad} delay={300}>
                {props.commanModalMode ? '' : 
                <Fragment>
                <Form.Item name="formats" label="Форматы"
                    rules={[{ required: true, message: '' }]}>
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите форматы"                        
                        optionFilterProp="children"
                        allowClear={true}
                        filterOption={(input: string, option: { children: string }| undefined) =>
                            option ? option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0 : false
                        }
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = props.stateSchedule.availableFormats.map((param) => (param.id))
                                props.setFormatsParamsValue(fr)                                
                                props.form.setFieldsValue({
                                    formats: fr
                                })
                            }
                            else{
                                props.setFormatsParamsValue(value)
                            }
                        }}
                    >   
                    <Option value="all">Выбрать всё</Option>                
                        {props.stateSchedule.availableFormats.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.id ? param.value: "Формат не настроен"}
                            </Option>
                        ))}
                    </Select>    
                </Form.Item>
                <Form.Item name="cities" label="Города"
                    rules={[{ required: true, message: '' }]}>
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите города"                        
                        optionFilterProp="children"
                        allowClear={true}
                        filterOption={(input: string, option: { children: string }| undefined) =>
                            option ? option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0 : false
                        }
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = props.stateSchedule.availableCities.map((param) => (param.id))
                                props.setCitiesParamsValue(fr)                                
                                props.form.setFieldsValue({
                                    cities: fr
                                })
                            }
                            else{
                                props.setCitiesParamsValue(value)
                            }
                        }}
                    >   
                    <Option value="all">Выбрать всё</Option>                         
                        {props.stateSchedule.availableCities.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.id ? param.value: "Город неопределен"}
                            </Option>
                        ))}
                    </Select>    
                </Form.Item>
                <Form.Item name="shops" label="Магазины"
                    rules={[{ required: true, message: '' }]}>
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите магазины"   
                        allowClear={true}                     
                        optionFilterProp="children"
                        filterOption={(input: string, option: { children: string }| undefined) =>
                            option ? option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0 : false
                        }                        
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = props.filterShops.map((param) => (param.id))
                                // props.setCheckShopsValue(fr)                                
                                props.form.setFieldsValue({
                                    shops: fr
                                })
                            }
                            else{
                                // props.setCheckShopsValue(value)
                            }
                        }}
                    >   
                        <Option value="all">Выбрать всё</Option>                     
                        {props.filterShops.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select>   
                </Form.Item>
                <Form.Item
                    name="waresGroups"
                    label="Товарная группа"
                    rules={[{ required: true, message: '' }]}
                >
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите товарные группы"
                        allowClear={true}                        
                        optionFilterProp="children"
                        filterOption={(input: string, option: { children: string }| undefined) =>
                            option ? option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0 : false
                        }                    
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = props.stateSchedule.availableWaresGroups.map((param) => (param.id))                               
                                props.form.setFieldsValue({
                                    waresgroup: fr
                                })
                            }
                        }}
                    >      
                        <Option value="all">Выбрать всё</Option>            
                        {props.stateSchedule.availableWaresGroups.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select> 
                </Form.Item>
                <Form.Item
                    name="producers"
                    label="Производители"
                    rules={[{ required: true, message: '' }]}
                >
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите производителей"                        
                        optionFilterProp="children"
                        allowClear={true}
                        filterOption={(input: string, option: { children: string }| undefined) =>
                            option ? option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0 : false
                        }                    
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = props.stateSchedule.availableProducers.map((param) => (param.id))                             
                                props.form.setFieldsValue({
                                    producer: fr
                                })
                            }
                        }}
                    >       
                        <Option value="all">Выбрать всё</Option>                
                        {props.stateSchedule.availableProducers.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select> 
                </Form.Item>
                <Form.Item
                    name="tempMode"
                    label="Температурный режим"
                    rules={[{ required: true, message: '' }]}
                >
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите температурные режимы"                        
                        optionFilterProp="children"
                        allowClear={true}
                        filterOption={(input: string, option: { children: string }| undefined) =>
                            option ? option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0 : false
                        }                    
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = props.stateSchedule.availableTempMode.map((param) => (param.id))                               
                                props.form.setFieldsValue({
                                    tempMode: fr
                                })
                            }
                        }}
                    >       
                        <Option value="all">Выбрать всё</Option>                
                        {props.stateSchedule.availableTempMode.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select> 
                </Form.Item>
                </Fragment>
                }
                <Form.Item
                    name="periodicity"
                    label="Периодичность поставки"
                    rules={[{ required: true, message: '' }]}
                >
                <Input.Group compact>
                    <Form.Item
                        name={['periodicity', 'number']}
                        noStyle
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input type="number" min="1" addonBefore="каждые" addonAfter="недели" style={{ width: '50%' }}
                        onChange={(e) => {        
                            //@ts-ignore             
                            if (e.target.valueAsNumber > 1) {
                                props.setNeedEvenWeek(true);
                            }
                            else{
                                props.setNeedEvenWeek(false);
                            }
                        }}
                        />
                    </Form.Item>
                    {props.needEvenWeek ? 
                    <Form.Item
                        name={['periodicity', 'value']}
                        noStyle
                        rules={[{ required: true, message: '' }]}
                    >
                        <Radio.Group style={{paddingLeft: '3px'}}>
                            <Radio value={1}>Нечет</Radio>
                            <Radio value={2}>Чет</Radio>
                        </Radio.Group>
                    </Form.Item>
                    : ''}
                </Input.Group>
                    
                </Form.Item>
                
                <Form.Item
                    name="sending"
                    label="Способ отправки"
                    rules={[{ required: true, message: '' }]}
                >
                    <Select 
                        placeholder="Укажите способ отправки"       
                        allowClear={true}
                    >                      
                        {props.sending.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select> 
                </Form.Item>
                <Form.Item
                    name="weekendsOrder"
                    label="Выходные дни для заказа"
                    rules={[{ required: true, message: '' }]}
                >
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите выходные дни для заказа"                        
                        optionFilterProp="children"
                        allowClear={true}                    
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = weeksday.map((param) => (param.name))                              
                                props.form.setFieldsValue({
                                    weekendsOrder: fr
                                })
                            }
                        }}
                    >        
                    <Option value="all">Выбрать всё</Option>                     
                    {weeksday.map((param) => (
                        <Option key={param.key} value={param.name}>
                            {param.name}
                        </Option>
                    ))}
                    </Select> 
                </Form.Item>
                <Form.Item
                    name="timeOrder"
                    label="Время заказа, до"
                    rules={[{ required: true, message: '' }]}
                >
                    <TimePicker 
                            style={{width: '100%'}}
                            locale={locale}
                            />
                </Form.Item>
                <Form.Item
                    name="countDaysDelivery"
                    label="Срок поставки, дн"
                    rules={[{ required: true, message: '' }]}
                >
                    <Input placeholder="" type="number"
                    />
                </Form.Item>
                <Form.Item
                    name="dayDelivery"
                    label="Дни поставки"
                    rules={[{ required: true, message: '' }]}
                >
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите дни поставки"                        
                        optionFilterProp="children"
                        allowClear={true}                    
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = weeksday.map((param) => (param.name))                               
                                props.form.setFieldsValue({
                                    dayDelivery: fr
                                })
                            }
                        }}
                    >         
                    <Option value="all">Выбрать всё</Option>                    
                    {weeksday.map((param) => (
                        <Option key={param.key} value={param.name}>
                            {param.name}
                        </Option>
                    ))}
                    </Select> 
                </Form.Item>
                <Form.Item
                    name="weekendsDelivery"
                    label="Выходные дни отгрузки"
                    rules={[{ required: true, message: '' }]}
                >
                    <Select 
                        mode="multiple" 
                        maxTagCount="responsive" 
                        placeholder="Укажите выходные дни для отгрузки"                        
                        optionFilterProp="children"
                        allowClear={true}                    
                        onChange={(value: string | string[]) => {       
                            //@ts-ignore                     
                            if (value.includes('all')) {
                                let fr = weeksday.map((param) => (param.name))                                
                                props.form.setFieldsValue({
                                    weekendsDelivery: fr
                                })
                            }
                        }}
                    >        
                    <Option value="all">Выбрать всё</Option>                     
                    {weeksday.map((param) => (
                        <Option key={param.key} value={param.name}>
                            {param.name}
                        </Option>
                    ))}
                    </Select> 
                </Form.Item>
                <Form.Item
                    name="comment"
                    label="Комментарий"
                >
                    <TextArea
                        rows={2}
                    />
                </Form.Item>
                </Spin>
            </Form>
        </Modal>
    )
}
