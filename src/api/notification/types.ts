import { ICommonResponse } from "api/types";

export interface INotification {
    id: string,
    createdAt: string,
    isRead: boolean,
    title: string,
    message: string,
    url: string
}
export interface INotificationResponse extends ICommonResponse {
    data: INotification[]
}

export interface INotificationRequest {
    id: string,
    isRead: boolean
}
