import React, { Fragment } from 'react'
import { Form, Input, Button } from 'antd'
import './styles.css'
import { IHome } from "types"


interface IHomeFormProps{
    handleSubmit(values: IHome): void,
    handleError(error: any): void,
    Result: string,
    Result2: string
}

export default function HomeForm(props: IHomeFormProps) {
    
    console.log('components.home.homeForm.HomeForm', props)
    const onFinish = (values: any) => {
        props.handleSubmit(values)
      }
    
      const onFinishFailed = (errorInfo: any) => {
        console.log('Failed:', errorInfo)
      }
      
    return (
        <Fragment>
            <Form
                name="basic"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
            >
                <h3 className="main-label">Тестовая домашняя форма</h3>
                <Form.Item
                    name="Test"
                >          
                <Input
                        placeholder="test"
                    />
                </Form.Item>
                <Form.Item
                    name="Comment"
                >
                <Input
                        placeholder="comment"
                    />
                </Form.Item>
                
                <Form.Item>
                    <Button type="primary" htmlType="submit" className="home-form-button">
                        Получить данные из сервера
                    </Button>
                </Form.Item>
                <br/>
                <div style={{fontSize: 14, color: 'blue'}}>
                Диспатч результата запроса на сервер из саги:
                <br/>
                </div>
                { props.Result }         
            </Form>
        </Fragment>
    )
}
