import React from "react"
import { Spin } from "antd"

export default () => {
    return (
        <Spin
            size="large"
            style={{ height: "100%" }}
            spinning={true}
            delay={300}
        ></Spin>
    )
}
