import { apiSlice } from "api/apiSlice";
import { INotificationRequest, INotificationResponse } from "./types";
import { ICommonResponse } from "api/types";

export const notificationApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getNotifications: builder.query<INotificationResponse, void>({
            query: () => `/notifications`,
        }),
        postReadsNotifications: builder.mutation<ICommonResponse, void>({
            query: () => {
                return {
                    url: `/notifications/set_read`,
                    method: 'POST',
                }
            },
        }),
        postReadNotification: builder.mutation<
            ICommonResponse,
            INotificationRequest
        >({
            query: (params) => {
                return {
                    url: `/notifications/${params.id}`,
                    method: 'PATCH',
                    body: {
                        isRead: params.isRead,
                    },
                }
            },
        }),
    }),
})