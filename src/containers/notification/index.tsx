/* eslint-disable */

import "./styles.css"
import React, { useCallback, useEffect, useMemo, useState } from "react"
import dayjs from "dayjs"
import { Button, List } from "antd"
import { NotificationComponent } from "components/notification"
import { notificationApi } from "api/notification/api"
import { useNavigate } from "react-router-dom"
import { INotification } from "api/notification/types"
import { NotificationContentItem } from "components/notification/content/contentItem"
interface NotificationContainerProps {
    menuFold: boolean
    editCollapsed: () => void
}

const PAGE_SIZE = 20
const NOTIFICATION_UPDATE_INTERVAL = 30_000

export const NotificationContainer: React.FC<NotificationContainerProps> = (
    props
) => {
    const navigate = useNavigate()
    const [
        loadMoreNotificationsPageNumber,
        setLoadMoreNotificationsPageNumber,
    ] = useState(2)
    const [notificationList, setNotificationList] = useState<INotification[]>(
        []
    )
    const [activeSpinLoadingItems, setActiveSpinLoadingItems] = useState<
        string[]
    >([])
    const [countActiveNotifications, setActiveNotifications] = useState(0)
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const [triggerGetNotifications, { isLoading: isLoadingNotification }] =
        notificationApi.useLazyGetNotificationsQuery()

    const [triggerMarkAsRead] =
        notificationApi.usePostReadNotificationMutation()
    const [triggerMarkAllAsRead] =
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
            setLoadMoreNotificationsPageNumber(2)
        } catch (e) {
            console.error("Failed get notifications", e)
        }
    }, [triggerGetNotifications])

    useEffect(() => {
        const intervalId = setInterval(() => {
            if (!isDropdownOpen) {
                getNotifications()
            }
        }, NOTIFICATION_UPDATE_INTERVAL)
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
                console.error("Failed to mark as read", e)
            } finally {
                setActiveSpinLoadingItems((prev) =>
                    prev.filter((itemId) => itemId !== id)
                )
            }
        },
        [triggerMarkAsRead, setActiveSpinLoadingItems]
    )

    const markAllAsRead = useCallback(async () => {
        try {
            await triggerMarkAllAsRead().unwrap()
            setNotificationList((prev) =>
                prev.map((notification) => {
                    return {
                        ...notification,
                        isRead: true,
                    }
                })
            )
            setActiveNotifications(0)
        } catch (e) {
            console.error("Failed to mark all as read", e)
        }
    }, [triggerMarkAllAsRead])

    const loadMoreNotifications = useCallback(async () => {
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
            console.error("Failed to load more notifications", e)
        }
    }, [
        triggerGetNotifications,
        setNotificationList,
        loadMoreNotificationsPageNumber,
        isLoadingNotification,
    ])

    useEffect(() => {
        getNotifications()
    }, [getNotifications])

    const content = useMemo(
        () => (
            <div className="NotificationContent__dropdown">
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
                            dayjs(notif.createdAt).isSame(dayjs(), "day")
                        )
                        .sort((a, b) =>
                            dayjs(b.createdAt).diff(dayjs(a.createdAt))
                        )}
                    renderItem={(item) => (
                        <NotificationContentItem
                            item={item}
                            activeSpinLoadingItems={activeSpinLoadingItems}
                            handleNavigateNotification={
                                handleNavigateNotification
                            }
                            handleMarkAsRead={handleMarkAsRead}
                        />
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
                                !dayjs(notif.createdAt).isSame(dayjs(), "day")
                        )
                        .sort((a, b) =>
                            dayjs(b.createdAt).diff(dayjs(a.createdAt))
                        )}
                    renderItem={(item) => (
                        <NotificationContentItem
                            item={item}
                            activeSpinLoadingItems={activeSpinLoadingItems}
                            handleNavigateNotification={
                                handleNavigateNotification
                            }
                            handleMarkAsRead={handleMarkAsRead}
                        />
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
