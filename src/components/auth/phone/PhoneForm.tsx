import React from 'react'
import { Form, Input, Button, notification, Row, Spin } from 'antd'
import InputMask from 'react-input-mask'
import { PhoneOutlined} from '@ant-design/icons'
import { SendSms } from 'types/handlers/ILogin'
import ReactCodeInput from 'react-code-input'
import { IUser, IConfirmSms} from 'types'
import './styles.css'

interface PhoneFormProps{
    submit(values: SendSms): void,
    confirm(values: IConfirmSms): void,
    handleError(error: any): void,
    user: IUser,
    code: any,
    setCode: any,
    loading: boolean
    // time:any,
    // setTime:any,
    // timerOn:any,
    // setTimerOn:any
}
const openNotification = (type: string, message: string, description: string) => {
    // @ts-ignore
    notification[type]({
        message: message,
        description: description,
    })
}

export default function PhoneForm(props: PhoneFormProps) {

    const onFinish = (values: any) => {
        values.login = props.user.unauth.login ? props.user.unauth.login : ""
        if('code' in values){
            values.code = props.code   
            values.phone =  props.user.unauth.phone        
            props.confirm(values)  
        } 
        else{
            values.phone = values.phone.replace(/[^\d]/g, '')//в строке телефон  оставим только цифры
            props.submit(values)   
        }             
    }

    const onFinishFailed = (errorInfo: any) => {
        openNotification('error',
                        'Авторизация',
                        'Ошибка при авторизации: ' + errorInfo)
    }
    const replaceNumbers = (str:string) => {
        let count = 0;
        let matches = [2,3,4,5,6,7]
        return str.replace(/\d/g, (d:any) => matches.includes(++count) ? '*' : d);
      };

    return (
        <Form
            name="loginForm"
            className="login-form"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}>

            <h3 className="main-label">SMS-Авторизация</h3>
            {props.user && props.user.unauth.phone ? 
            // так не работало  из-за  defaultValue  постоянно обновлялся компонент во время ввода кода и падал
                // <InputMask mask="+7 999 999 99 99" disabled defaultValue={props.user.unauth.phone ? props.user.unauth.phone : ""} > 
                //     {(inputProps: any) => <Input  value={props.user.unauth.phone} {...inputProps} disabled prefix={<PhoneOutlined className="site-form-item-icon" />} placeholder="Телефон"/>}
                // </InputMask>
                    <Row>Введите код, который мы направили вам на телефон +{replaceNumbers(props.user.unauth.phone)}</Row>                
                :
                
                <Form.Item
                name="phone"
                rules={[{ required: true, message: 'Пожалуйста, введите телефон!',  pattern: new RegExp('^\\+7 \\d{3} \\d{3} \\d{2} \\d{2}$') }]}
                >   
                    <InputMask mask="+7 999 999 99 99">
                        {(inputProps: any) => <Input  {...inputProps}  prefix={<PhoneOutlined className="site-form-item-icon" />} placeholder="Телефон"/>}
                    </InputMask>
                </Form.Item> 
            }
            
            {props.user && props.user.unauth.sms_was_send ? 
                <Form.Item
                    name="code"
                    rules={[{ required: false, message: 'Пожалуйста, введите пароль!' }]}
                    >
                    <Spin size="large" spinning={props.loading}>
                        {!props.loading ? 
                        <ReactCodeInput name="code" inputMode="numeric"  fields={4} onChange={e => props.setCode(e)}/>   
                        : ''}          
                    </Spin>    
                    {/* Надо доделать блок с повторной отправкой смс */}
                    {/* <Row>
                        {props.time > 0 ? 
                            <Row className="counter">Выслать код через {props.time}</Row> 
                            :
                            // props.setTimerOn(false)
                            <Row className="counter">Получить новый код</Row>                        
                        }
                        <Row className="timer"></Row>
                    </Row> */}
                </Form.Item>
             : ''}      

            <Form.Item>
                <Button type="primary" htmlType="submit" className="login-form-button">
                    Подтвердить
                </Button>
            </Form.Item>
        </Form>
    )
}