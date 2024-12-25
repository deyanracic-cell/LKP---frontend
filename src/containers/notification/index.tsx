import React, { useCallback, useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import { Button, List } from 'antd'
import { ReactComponent as ArrowIcon } from 'icons/aside__arrow.svg'
import './styles.css'
import { NotificationComponent } from 'components/notification'
import { notificationApi } from 'api/notification/api'
import { Spin } from 'antd/lib'
import { useNavigate } from 'react-router-dom'
import { INotification } from 'api/notification/types'
interface NotificationContainerProps {
    menuFold: boolean;
    editCollapsed: () => void
}

const PAGE_SIZE = 20

export const NotificationContainer: React.FC<NotificationContainerProps> = (props) => {
    const navigate = useNavigate()
    const [
        loadMoreNotificationsPageNumber,
        setLoadMoreNotificationsPageNumber,
    ] = useState(2)
    const [notificationList, setNotificationList] = useState<INotification[]>([])
    console.log('notificationList', notificationList)
    const [activeSpinLoadingItems, setActiveSpinLoadingItems] = useState<string[]>([])
    const [countActiveNotifications, setActiveNotifications] = useState(0)
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    console.log('isDropdownOpen', isDropdownOpen)
    const [
        triggerGetNotifications,
        { data: notificationsData, isLoading: isLoadingNotification },
    ] = notificationApi.useLazyGetNotificationsQuery()

    const [triggerMarkAsRead, { isLoading: isLoadingMarkAsRead }] = notificationApi.usePostReadNotificationMutation()
    const [triggerMarkAllAsRead, { isLoading: isLoadingMarkAllAsRead }] =
        notificationApi.usePostReadsNotificationsMutation()

    const getNotifications = useCallback(async () => {
        try {
            const response = await triggerGetNotifications({
                page_num: 1,
                is_read: null,
                page_size: PAGE_SIZE,
            }).unwrap()
            setNotificationList(response.data)
            setActiveNotifications(response.countUnread)
        } catch (e) {
            console.error('Failed get notifications', e)
        }

        console.log('getNotification')
    }, [triggerGetNotifications])

    useEffect(() => {
        const intervalId = setInterval(() => {
            if (!isDropdownOpen) {
                getNotifications()
            }
        }, 10_000)
        return () => clearInterval(intervalId)
    }, [getNotifications, isDropdownOpen])

    const handleNavigateNotification = useCallback(
        (url: string | null) => {
            if (url) {
                navigate(url, { replace: true })
            }
        },
        [navigate]
    )
    const handleMarkAsRead = useCallback(
        async (id: string, isRead: boolean) => {
            setActiveSpinLoadingItems((prev) => [...prev, id])
            try {
                await triggerMarkAsRead({
                    id,
                    isRead: !isRead,
                }).unwrap()
                setActiveNotifications((prev) => prev - 1)
                setNotificationList((prev) =>
                    prev.map((notification) => {
                        if (notification.id === id) {
                            return {
                                ...notification,
                                isRead: !isRead,
                            }
                        }
                        return notification
                    })
                )
            } catch (e) {
                console.error('Failed to mark as read', e)
            } finally {
                setActiveSpinLoadingItems((prev) =>
                    prev.filter((itemId) => itemId !== id)
                )
            }
            console.log('handleMarkAsRead')
        },
        [triggerMarkAsRead, setActiveSpinLoadingItems]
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

    const loadMoreNotifications = useCallback(async () => {
        console.log('loadMoreNotifications')
        if (isLoadingNotification) {
            return
        }
        try {
            const response = await triggerGetNotifications({
                page_num: loadMoreNotificationsPageNumber,
                is_read: null,
                page_size: PAGE_SIZE,
            }).unwrap()
            setNotificationList((prev) => [...prev, ...response.data])
            setLoadMoreNotificationsPageNumber((prev) => prev + 1)
        } catch (e) {
            console.error('Failed to load more notifications', e)
        }
    }, [
        triggerGetNotifications,
        setNotificationList,
        loadMoreNotificationsPageNumber,
        isLoadingNotification,
    ])

    useEffect(() => {
        getNotifications()
    }, [])



    const content = useMemo(
        () => (
            <div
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
                    locale={{
                        emptyText: (
                            <p className="NotificationContent__empty-text">
                                Новых уведомлений нет
                            </p>
                        ),
                    }}
                    loading={isLoadingNotification}
                    className="NotificationContent__news"
                    dataSource={notificationList
                        .filter((notif) =>
                            dayjs(notif.createdAt).isSame(dayjs(), 'day')
                        )
                        .sort((a, b) =>
                            dayjs(b.createdAt).diff(dayjs(a.createdAt))
                        )}
                    renderItem={(item) => (
                        <Spin
                            spinning={activeSpinLoadingItems.includes(item.id)}
                        >
                            <List.Item
                                onClick={() => {
                                    handleNavigateNotification(item.url)
                                    if (!item.isRead) {
                                        handleMarkAsRead(
                                            item.id,
                                            item.isRead
                                        )
                                    }
                                    // handleMarkAsRead(
                                    //     item.id,
                                    //     item.isRead
                                    // )
                                }}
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
                                {item.url && (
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
                    locale={{
                        emptyText: (
                            <p className="NotificationContent__empty-text">
                                Уведомлений нет
                            </p>
                        ),
                    }}
                    loading={isLoadingNotification}
                    className="NotificationContent__news"
                    dataSource={notificationList
                        .filter(
                            (notif) =>
                                !dayjs(notif.createdAt).isSame(dayjs(), 'day')
                        )
                        .sort((a, b) =>
                            dayjs(b.createdAt).diff(dayjs(a.createdAt))
                        )}
                    renderItem={(item) => (
                        <Spin
                            spinning={activeSpinLoadingItems.includes(item.id)}
                        >
                            <List.Item
                                onClick={() => {
                                    handleNavigateNotification(item.url)
                                    if (!item.isRead) {
                                        handleMarkAsRead(
                                            item.id,
                                            item.isRead
                                        )
                                    }
                                    // handleMarkAsRead(
                                    //     item.id,
                                    //     item.isRead
                                    // )
                                }}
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
                                {item.url && (
                                    <ArrowIcon className="NotificationContent__new-arrow-icon" />
                                )}
                            </List.Item>
                        </Spin>
                    )}
                />
            </div>
        ),
        [
            notificationList,
            handleMarkAsRead,
            isLoadingNotification,
            markAllAsRead,
            activeSpinLoadingItems,
            handleNavigateNotification,
        ]
    )
    return (
        <NotificationComponent
            setIsDropdownOpen={setIsDropdownOpen}
            content={content}
            menuFold={props.menuFold}
            editCollapsed={props.editCollapsed}
            count={countActiveNotifications}
            isLoadingNotification={isLoadingNotification}
            notificationListLength={notificationList.length}
            loadMoreNotifications={loadMoreNotifications}
        />
    )
}
