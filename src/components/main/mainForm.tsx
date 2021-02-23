import React from 'react'
import { Form } from 'antd'
import { IMain } from "types"
import './styles.css'


interface IHomeFormProps{
    handleSubmit(values: IMain): void,
    handleError(error: any): void,
}

export default function MainForm(props: IHomeFormProps) {
    
    const onFinish = (values: any) => {
        props.handleSubmit(values)
      }
    
      const onFinishFailed = (errorInfo: any) => {
        console.log('Failed:', errorInfo)
      }
      
    return (
            <Form
                name="basic"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
            >
                <h3 className="main-label">Тестовая главная форма</h3>
            </Form>
    )
}
