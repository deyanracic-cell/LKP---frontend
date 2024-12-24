import React, { useState } from 'react'
import dayjs from 'dayjs'
import { Button, List } from 'antd'
import { ReactComponent as ArrowIcon } from 'icons/aside__arrow.svg'

import './styles.css'
import { NotificationComponent } from 'components/notification'
import { notificationApi } from 'api/notification/api'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { Spin } from 'antd/lib'

const notifications = [
    {
        id: 1,
        title: 'Новое уведомление1',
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

interface NotificationContainerProps {
    menuFold: boolean;
    editCollapsed: () => void
}
export const NotificationContainer: React.FC<NotificationContainerProps> = (props) => {
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [notificationList, setNotificationList] = useState(notifications)

    const [triggerGetNotifications, { data: notificationsData, isLoading: notificationLoading }] =
        notificationApi.useLazyGetNotificationsQuery()

    console.log('notificationsData', notificationsData)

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

    //пример
    // setLoading(true)
    // try {
    //     const response = await registerPartnerFetch(data).unwrap()
    //     const description = response.data.messages.join('. ')
    //     openNotification(
    //         'success',
    //         'Выполнено',
    //         // "Запрос на регистрацию отправлен, о результатах сообщим на email! Вы можете авторизоваться и заполнить анкету поставщика"
    //         description
    //     )
    //     // авторизовываем сразу пользователя
    //     await lsSaveToken({ data: response.tokens})
    //     dispatch(authActions.setAuthInfo({
    //         ...response.tokens,
    //         tokenIsRefresh: false,
    //     }))

    //     if(response.data.questionnaire) {
    //         navigate('/questionnaire', { replace: true })
    //     }

    //     return Promise.resolve(true)
    // } finally {
    //     setLoading(false)
    // }


    const content = (
        <Spin spinning={notificationLoading} className="NotificationContent__dropdown">
            <div className="NotificationContent__dropdown-divider">
                <p className="NotificationContent__divider-text">Сегодня</p>
                <Button
                    type="default"
                    onClick={markAllAsRead}
                    className="NotificationContent__divider-btn"
                >
                    Отметить прочитанными
                </Button>
            </div>
            <List
                className="NotificationContent__news"
                dataSource={notificationList.filter((notif) =>
                    dayjs(notif.date).isSame(dayjs(), 'day')
                )}
                renderItem={(item) => (
                    <List.Item
                        onClick={() => handleMarkAsRead(item.id)}
                        style={{
                            backgroundColor: item.isRead ? '#f0f0f0' : '#fff',
                        }}
                        className={`NotificationContent__new`}
                    >
                        <List.Item.Meta
                            title={
                                <div className="NotificationContent__new-header">
                                    <p className="NotificationContent__new-title">
                                        {item.title}
                                    </p>
                                    <small className="NotificationContent__new-time">
                                        {dayjs(item.date).format(
                                            'YYYY.MM.DD HH:mm'
                                        )}
                                    </small>
                                </div>
                            }
                            description={
                                <p className="NotificationContent__new-description">
                                    {item.description}
                                </p>
                            }
                        />
                        <ArrowIcon className="NotificationContent__new-arrow-icon" />
                    </List.Item>
                )}
            />
            <div className="NotificationContent__dropdown-divider">
                <p className="NotificationContent__divider-text">Раннее</p>
            </div>
            <List
                className="NotificationContent__news"
                dataSource={notificationList.filter(
                    (notif) => !dayjs(notif.date).isSame(dayjs(), 'day')
                )}
                renderItem={(item) => (
                    <List.Item
                        onClick={() => handleMarkAsRead(item.id)}
                        style={{
                            backgroundColor: item.isRead ? '#f0f0f0' : '#fff',
                        }}
                        className={`NotificationContent__new`}
                    >
                        <List.Item.Meta
                            title={
                                <div className="NotificationContent__new-header">
                                    <p className="NotificationContent__new-title">
                                        {item.title}
                                    </p>
                                    <small className="NotificationContent__new-time">
                                        {dayjs(item.date).format(
                                            'YYYY.MM.DD HH:mm'
                                        )}
                                    </small>
                                </div>
                            }
                            description={
                                <p className="NotificationContent__new-description">
                                    {item.description}
                                </p>
                            }
                        />
                    </List.Item>
                )}
            />
        </Spin>
    )

    const getNotifications = () => {
        triggerGetNotifications()
        console.log('getNotification')
    }
    return (
        <NotificationComponent
            getNotification={getNotifications}
            content={content}
            markAllAsRead={markAllAsRead}
            handleMarkAsRead={handleMarkAsRead}
            notificationList={notifications}
            menuFold={props.menuFold}
            editCollapsed={props.editCollapsed}
        />
    )
}
