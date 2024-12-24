import { apiSlice } from "api/apiSlice";
import { INotificationGetRequest, INotificationReadRequest, INotificationResponse } from "./types";
import { ICommonResponse } from "api/types";

export const notificationApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getNotifications: builder.query<
            INotificationResponse,
            INotificationGetRequest
        >({
            query: (params) =>
                `/notifications?page_num=${Number(params.page_num)}?page_size=20?is_read=${params.is_read}`,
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
            INotificationReadRequest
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