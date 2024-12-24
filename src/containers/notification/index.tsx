import React, { useCallback, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { Button, List } from 'antd'
import { ReactComponent as ArrowIcon } from 'icons/aside__arrow.svg'

import './styles.css'
import { NotificationComponent } from 'components/notification'
import { notificationApi } from 'api/notification/api'
import { Spin } from 'antd/lib'
import { useNavigate } from 'react-router-dom'

const notifications = [
    {
        id: 'e3232e2e',
        createdAt: '2024-12-24T02:45:54.373Z',
        isRead: false,
        title: 'Титульный текст',
        message:
            'lorem ipsum dolor sit amet, consectetur lorem ipsum dolor sit amet',
        url: '/services/priceChange',
    },
    {
        id: 'e323223ee2e',
        createdAt: '2024-12-25T06:40:54.373Z',
        isRead: false,
        title: 'Титульный текст пусто',
        message:
            'lorem ipsum dolor sit amet, consectetur lorem ipsum dolor sit amet',
        url: '',
    },
    {
        id: 'e3232qwe2e',
        createdAt: '2024-12-26T06:35:54.373Z',
        isRead: false,
        title: 'Титульный текст null',
        message:
            'lorem ipsum dolor sit amet, consectetur lorem ipsum dolor sit amet',
        url: null,
    },
    {
        id: 'e3232edas2e',
        createdAt: '2024-12-27T02:45:54.373Z',
        isRead: false,
        title: 'Титульный текст',
        message:
            'lorem ipsum dolor sit amet, consectetur lorem ipsum dolor sit amet',
        url: 'dsadasasd',
    },
]

interface NotificationContainerProps {
    menuFold: boolean;
    editCollapsed: () => void
}
export const NotificationContainer: React.FC<NotificationContainerProps> = (props) => {
    const navigate = useNavigate()
    // const [
    //     triggerGetNotifications,
    //     { data: notificationsData, isLoading: isLoadingNotification },
    // ] = notificationApi.useLazyGetNotificationsQuery()

    const [triggerMarkAsRead, { isLoading: isLoadingMarkAsRead }] = notificationApi.usePostReadNotificationMutation()
    const [triggerMarkAllAsRead, { isLoading: isLoadingMarkAllAsRead }] =
        notificationApi.usePostReadsNotificationsMutation()

    const getNotifications = useCallback(() => {
        // triggerGetNotifications({page_num: 1, is_read: true})
        console.log('getNotification')
    }, [])

    // useEffect(() => {
    //     getNotifications()

    //     const intervalId = setInterval(getNotifications, 30_000)
    //     return () => clearInterval(intervalId)

    // }, [triggerGetNotifications, getNotifications])

    const handleMarkAsRead = useCallback(
        async (id: string, url: string | null, isRead: boolean) => {
            try {
                const response = await triggerMarkAsRead({
                    id,
                    isRead: !isRead,
                }).unwrap()

                if (url) {
                    navigate(url, { replace: true })
                }
                console.log('response', response)
            } catch (e) {
                console.error('Failed to mark as read', e)
            }
            console.log('handleMarkAsRead')
        },
        [triggerMarkAsRead, navigate]
    )

    const markAllAsRead = useCallback(async () => {
        try {
            const response = await triggerMarkAllAsRead().unwrap()
            console.log('response', response)
        } catch (e) {
            console.error('Failed to mark all as read', e)
        }
        console.log('markAllAsRead')
    }, [triggerMarkAllAsRead])

    const content = (
        <Spin
            spinning={false}
            // spinning={isLoadingNotification}
            className="NotificationContent__dropdown"
        >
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
                dataSource={notifications
                    .filter((notif) =>
                        dayjs(notif.createdAt).isSame(dayjs(), 'day')
                    )
                    .sort((a, b) =>
                        dayjs(b.createdAt).diff(dayjs(a.createdAt))
                    )}
                renderItem={(item) => (
                    <Spin
                        spinning={isLoadingMarkAsRead || isLoadingMarkAllAsRead}
                    >
                        <List.Item
                            onClick={() =>
                                handleMarkAsRead(item.id, item.url, item.isRead)
                            }
                            className={`NotificationContent__new ${
                                item.isRead
                                    ? ''
                                    : 'NotificationContent__new_active'
                            }`}
                        >
                            <List.Item.Meta
                                title={
                                    <div className="NotificationContent__new-header">
                                        <p className="NotificationContent__new-title">
                                            {item.title}
                                        </p>
                                        <small className="NotificationContent__new-time">
                                            {dayjs(item.createdAt).format(
                                                'YYYY.MM.DD HH:mm'
                                            )}
                                        </small>
                                    </div>
                                }
                                description={
                                    <p className="NotificationContent__new-description">
                                        {item.message}
                                    </p>
                                }
                            />
                            {item.url &&(
                                <ArrowIcon className="NotificationContent__new-arrow-icon" />
                            )}
                        </List.Item>
                    </Spin>
                )}
            />
            <div className="NotificationContent__dropdown-divider">
                <p className="NotificationContent__divider-text">Раннее</p>
            </div>
            <List
                className="NotificationContent__news"
                dataSource={notifications
                    .filter(
                        (notif) =>
                            !dayjs(notif.createdAt).isSame(dayjs(), 'day')
                    )
                    .sort((a, b) =>
                        dayjs(b.createdAt).diff(dayjs(a.createdAt))
                    )}
                renderItem={(item) => (
                    <List.Item
                        onClick={() =>
                            handleMarkAsRead(item.id, item.url, item.isRead)
                        }
                        className={`NotificationContent__new ${
                            item.isRead ? '' : 'NotificationContent__new_active'
                        }`}
                    >
                        <List.Item.Meta
                            title={
                                <div className="NotificationContent__new-header">
                                    <p className="NotificationContent__new-title">
                                        {item.title}
                                    </p>
                                    <small className="NotificationContent__new-time">
                                        {dayjs(item.createdAt).format(
                                            'YYYY.MM.DD HH:mm'
                                        )}
                                    </small>
                                </div>
                            }
                            description={
                                <p className="NotificationContent__new-description">
                                    {item.message}
                                </p>
                            }
                        />
                        {item.url && (
                            <ArrowIcon className="NotificationContent__new-arrow-icon" />
                        )}
                    </List.Item>
                )}
            />
        </Spin>
    )

    return (
        <NotificationComponent
            getNotification={getNotifications}
            content={content}
            menuFold={props.menuFold}
            editCollapsed={props.editCollapsed}
        />
    )
}
