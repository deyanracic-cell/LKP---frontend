/* eslint-disable */

import { DefaultOptionType } from "antd/lib/select"

export const inputContainOption = (
    input: string,
    option: DefaultOptionType | undefined
) => {
    return option && option.children
        ? option.children
              .toString()
              .toLowerCase()
              .indexOf(input.toLowerCase()) >= 0
        : false
}
