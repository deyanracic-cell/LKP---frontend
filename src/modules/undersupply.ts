/* eslint-disable */

import { PeriodTypeUndersupply } from "types"

export const uuidv4 = () => {
    // @ts-ignore
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
        (
            c ^
            (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
        ).toString(16)
    )
}

export const emptyDate = {
    dayjs: undefined,
    dateString: "01.01.0001",
    dateString2: "0001-01-01",
}

export const emptyPeriod: PeriodTypeUndersupply = {
    startDate: {
        dayjs: undefined,
        dateString: "01.01.0001",
    },
    endDate: {
        dayjs: undefined,
        dateString: "01.01.0001",
    },
}
