/* eslint-disable */

import { Form, Spin } from "antd"
import { IOutsourcingPlanFactReportProps } from "types"
import "../styles.css"
import { OutsourcingPlanFactReportHeader } from "./header"
import { LAYOUT_HEIGHT, PADDING_MAIN } from "const/constants"
import { OutsourcingPlanFactReportBody } from "./body"

export const OutsourcingPlanFactReportForm: React.FC<
    IOutsourcingPlanFactReportProps
> = (props: IOutsourcingPlanFactReportProps) => {
    return (
        <div
            id="plan-fact-content"
            // style={{
            //     padding: PADDING_MAIN,
            //     height: LAYOUT_HEIGHT,
            //     overflow: "auto",
            // }}
        >
            <Spin size="large" spinning={props.loading}>
                <Form form={props.form} layout="horizontal" size="small">
                    <OutsourcingPlanFactReportHeader {...props} />
                    <OutsourcingPlanFactReportBody {...props} />
                </Form>
            </Spin>
        </div>
    )
}
