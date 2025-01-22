/* eslint-disable */
import { List, Spin } from "antd/lib"
import { INotification } from "api/notification/types"
import { ReactComponent as ArrowIcon } from "icons/aside__arrow.svg"
import dayjs from "dayjs"

interface INotificationContentItemProps {
    item: INotification
    handleNavigateNotification: (url: string | null) => void
    handleMarkAsRead: (id: string, isRead: boolean) => Promise<void>
    activeSpinLoadingItems: string[]
}
export const NotificationContentItem: React.FC<
    INotificationContentItemProps
> = (props) => {
    const {
        item,
        handleNavigateNotification,
        handleMarkAsRead,
        activeSpinLoadingItems,
    } = props
    return (
        <Spin spinning={activeSpinLoadingItems.includes(item.id)}>
            <List.Item
                onClick={() => {
                    handleNavigateNotification(item.url)
                    if (!item.isRead) {
                        handleMarkAsRead(item.id, item.isRead)
                    }
                    // handleMarkAsRead(
                    //     item.id,
                    //     item.isRead
                    // )
                }}
                className={`NotificationContent__new ${
                    item.isRead ? "" : "NotificationContent__new_active"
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
                                    "YYYY.MM.DD HH:mm"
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
    )
}
