import React, { useCallback, useState } from 'react'
import { shallowEqual,  useSelector } from 'react-redux'
import { selectUserState, selectMenuFoldState } from 'selectors/layout'
import { HeaderLogin } from 'components/LayoutApp/HeaderApp/Login'
import { authActions, appActions } from 'redux/actions'
import { userActions } from 'redux/actions'
import { ISupplier } from 'types'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from 'redux/store'
import dayjs from 'dayjs'
import { Button, List, Divider } from 'antd'
import './styles.css'

const notifications = [
    {
        id: 1,
        title: 'Новое уведомление',
        date: dayjs().toISOString(),
        description: 'Это уведомление за сегодня',
        isRead: false,
    },
    {
        id: 2,
        title: 'Напоминание',
        date: dayjs().subtract(1, 'day').toISOString(),
        description: 'Это уведомление ранее',
        isRead: false,
    },
    {
        id: 3,
        title: 'Новое уведомление',
        date: dayjs().toISOString(),
        description: 'Это уведомление за сегодня',
        isRead: false,
    },
    {
        id: 4,
        title: 'Напоминание',
        date: dayjs().subtract(1, 'day').toISOString(),
        description: 'Это уведомление ранее',
        isRead: false,
    },
    {
        id: 5,
        title: 'Новое уведомление',
        date: dayjs().toISOString(),
        description: 'Это уведомление за сегодня',
        isRead: false,
    },
    {
        id: 6,
        title: 'Напоминание',
        date: dayjs().subtract(1, 'day').toISOString(),
        description: 'Это уведомление ранее',
        isRead: false,
    },
    {
        id: 7,
        title: 'Новое уведомление',
        date: dayjs().toISOString(),
        description: 'Это уведомление за сегодня',
        isRead: false,
    },
    {
        id: 8,
        title: 'Напоминание',
        date: dayjs().subtract(1, 'day').toISOString(),
        description: 'Это уведомление ранее',
        isRead: false,
    },
]
const LoginContainer: React.FC = (props) => {
    const userState = useSelector(selectUserState, shallowEqual)
    const menuFoldState = useSelector(selectMenuFoldState, shallowEqual)
    const dispatch = useAppDispatch()
    const navigate = useNavigate();

    const logoutCallback = useCallback(() => {
        dispatch(authActions.logout({navigate: navigate}))
    }, [dispatch, navigate])

    const [collapsed, setCollapsed] = useState(false)
    const collapsedCallBack = useCallback(() => {
        setCollapsed(!collapsed)
        dispatch(appActions.menuFold(!collapsed))
    }, [collapsed, dispatch])

    const editSupplierCallBack = useCallback(
        (supplier: ISupplier) => {
            dispatch(userActions.setCurrentSupplier(supplier))
        },
        [dispatch]
    )
    const [notificationList, setNotificationList] = useState(notifications)

        const handleMarkAsRead = (id: number) => {
            // setNotificationList((prev) =>
            //     prev.map((notif) =>
            //         notif.id === id ? { ...notif, isRead: true } : notif
            //     )
            // )
            console.log('handleMarkAsRead')
        }

        const markAllAsRead = () => {
            // setNotificationList((prev) =>
            //     prev.map((notif) => ({ ...notif, isRead: true }))
            // )
            console.log('markAllAsRead')
        }
    const content = (
        <div className="LoginContainer__dropdown">
            <div className="LoginContainer__dropdown-divider">
                <p className="LoginContainer__divider-text">Сегодня</p>
                <Button
                    type="default"
                    onClick={markAllAsRead}
                    className="LoginContainer__divider-btn"
                >
                    Отметить прочитанными
                </Button>
            </div>
            <List
                className="LoginContainer__news"
                dataSource={notificationList.filter((notif) =>
                    dayjs(notif.date).isSame(dayjs(), 'day')
                )}
                renderItem={(item) => (
                    <List.Item
                        onClick={() => handleMarkAsRead(item.id)}
                        style={{
                            backgroundColor: item.isRead ? '#f0f0f0' : '#fff',
                        }}
                        className={`LoginContainer__new`}
                    >
                        <List.Item.Meta
                            title={
                                <div className="LoginContainer__new-header">
                                    <p className="LoginContainer__new-title">
                                        {item.title}
                                    </p>
                                    <small className="LoginContainer__new-time">
                                        {dayjs(item.date).format(
                                            'YYYY.MM.DD HH:mm'
                                        )}
                                    </small>
                                </div>
                            }
                            description={
                                <p className="LoginContainer__new-description">
                                    {item.description}
                                </p>
                            }
                        />
                    </List.Item>
                )}
            />
            <div className="LoginContainer__dropdown-divider">
                <p className="LoginContainer__divider-text">Раннее</p>
            </div>
            <List
                className="LoginContainer__news"
                dataSource={notificationList.filter(
                    (notif) => !dayjs(notif.date).isSame(dayjs(), 'day')
                )}
                renderItem={(item) => (
                    <List.Item
                        onClick={() => handleMarkAsRead(item.id)}
                        style={{
                            backgroundColor: item.isRead ? '#f0f0f0' : '#fff',
                        }}
                        className={`LoginContainer__new`}
                    >
                        <List.Item.Meta
                            title={
                                <div className="LoginContainer__new-header">
                                    <p className="LoginContainer__new-title">
                                        {item.title}
                                    </p>
                                    <small className="LoginContainer__new-time">
                                        {dayjs(item.date).format(
                                            'YYYY.MM.DD HH:mm'
                                        )}
                                    </small>
                                </div>
                            }
                            description={
                                <p className="LoginContainer__new-description">
                                    {item.description}
                                </p>
                            }
                        />
                    </List.Item>
                )}
            />
        </div>
    )
    return (
        <HeaderLogin
            user={userState}
            logout={logoutCallback}
            menuFold={menuFoldState}
            editCollapsed={collapsedCallBack}
            editSupplier={editSupplierCallBack}
            content={content}
        />
    )
}

export default LoginContainer
