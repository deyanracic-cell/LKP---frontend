/* eslint-disable */

import React from "react"
import { Dropdown } from "antd"
import { ReactComponent as NotificationIcon } from "icons/notification-icon.svg"
import InfinityScroll from "react-infinite-scroll-component"
import "./styles.css"
import { Divider, Skeleton } from "antd/lib"

interface NotificationComponentProps {
    menuFold: boolean
    content: any
    editCollapsed: () => void
    count: number
    notificationListLength: number
    loadMoreNotifications: () => void
    isLoadingNotification: boolean
    setIsDropdownOpen: (isOpen: boolean) => void
}
export const NotificationComponent: React.FC<NotificationComponentProps> = (
    props
) => {
    return (
        <div className="Notification">
            <Dropdown
                overlay={
                    <InfinityScroll
                        scrollThreshold={0.8}
                        className="Notification__overlay"
                        dataLength={props.notificationListLength}
                        next={props.loadMoreNotifications}
                        hasMore
                        height={248}
                        loader={
                            <Skeleton
                                loading={props.isLoadingNotification}
                                className="NotificationContent__skeleton"
                                title={{ width: "50%" }}
                                paragraph={{ rows: 1, width: "100%" }}
                                active
                            />
                        }
                        endMessage={
                            <Divider
                                plain
                                className="NotificationContent__endMessage"
                            >
                                Все уведомления получены
                            </Divider>
                        }
                    >
                        {props.content}
                    </InfinityScroll>
                }
                trigger={["click"]}
                onOpenChange={(open) => props.setIsDropdownOpen(open)}
                // overlayClassName="Notification__overlay"
            >
                <button
                    className="Notifications__btn"
                    onClick={() => {
                        if (props.menuFold) {
                            props.editCollapsed()
                        }
                    }}
                >
                    <div className="Notification__container">
                        <NotificationIcon className="Notification__icon" />
                        {props.count > 0 && (
                            <div className="Notification__count">
                                <span className="Notification__count-text">
                                    {props.count}
                                </span>
                            </div>
                        )}
                    </div>
                    <p
                        className={`Notification__btn-text ${
                            props.menuFold
                                ? "Notification__btn-text_opacity"
                                : ""
                        }`}
                    >
                        Уведомления
                    </p>
                </button>
            </Dropdown>
        </div>
    )
}
