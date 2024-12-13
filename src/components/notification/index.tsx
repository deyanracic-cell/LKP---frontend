import React from 'react'
import { Dropdown } from 'antd'
import { ReactComponent as NotificationIcon } from 'icons/notification-icon.svg'
import './styles.css'

interface NotificationComponentProps {
    menuFold: boolean
    notificationList: any[]
    content: any
    editCollapsed: () => void
    markAllAsRead: () => void
    handleMarkAsRead: (id: number) => void
    getNotification: () => void
}
export const NotificationComponent: React.FC<NotificationComponentProps> = (props) => {
    return (
        <div className="Notification">
            <Dropdown
                overlay={props.content}
                trigger={['click']}
                onOpenChange={(open) => {
                    if (open) {
                        props.getNotification()
                    }
                }}
                overlayClassName="Notification__overlay"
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
                        <div className="Notification__count">
                            <span className="Notification__count-text">
                                2
                            </span>
                        </div>
                    </div>
                    <p
                        className={`Notification__btn-text ${
                            props.menuFold
                                ? 'Notification__btn-text_opacity'
                                : ''
                        }`}
                    >
                        Уведомления
                    </p>
                </button>
            </Dropdown>
        </div>
    )
}
