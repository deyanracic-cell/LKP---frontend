import { ICommonResponse } from 'api/types';

export interface INotification {
    id: string;
    createdAt: string;
    isRead: boolean;
    title: string;
    message: string;
    url: string;
}
export interface INotificationResponse extends ICommonResponse {
    data: INotification[];
    countUnread: number;
}

export interface INotificationReadRequest {
    id: string;
    isRead: boolean;
}

export interface INotificationGetRequest {
    is_read: boolean | null;
    page_num: number;
    page_size: number;
}
