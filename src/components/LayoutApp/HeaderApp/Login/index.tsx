import React from 'react'
import { Button } from 'antd'
import { ILoginProps } from 'types'
import { NavLink } from 'react-router-dom'
import './styles.css'


export const HeaderLogin: React.FC<ILoginProps> = (props) => {
    return <div className={'login'}>
            { props.user.login
                    ? <div>
                        {props.user.login}
                        <Button type={'link'} onClick={props.logout}>
                            Выйти
                        </Button>
                    </div>
                    : <NavLink to={'/login'}>Войти</NavLink> }
    </div>
}