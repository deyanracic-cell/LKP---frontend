/* eslint-disable */

export const checkErrorToShowNotification = (
    action: any,
    endpointName: string
) => {
    if (endpointName === "getSmsResult") {
        const error = action?.payload?.data || {}
        const data = error?.data

        const hasErrorStatus =
            data &&
            typeof data === "object" &&
            ["services_status", "cities_status", "overall_status"].some(
                (key) => data[key] === "error"
            )

        return !hasErrorStatus
    }

    return true
}
