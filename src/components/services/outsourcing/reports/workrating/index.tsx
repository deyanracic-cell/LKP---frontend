/* eslint-disable */

import { Form, Spin } from "antd"
import { IOutsourcingWorkRatingCompletedReportProps } from "types"
import "../styles.css"
// import { OutsourcingSheetCompletedReportHeader } from './header'
import { LAYOUT_HEIGHT, PADDING_MAIN } from "const/constants"
import { OutsourcingWorkRatingReportHeader } from "./header"
import { OutsourcingWorkRatingReportBody } from "./body"
// import { OutsourcingSheetCompletedReportBody } from './body'

export const OutsourcingWorkRatingForm: React.FC<
    IOutsourcingWorkRatingCompletedReportProps
> = (props: IOutsourcingWorkRatingCompletedReportProps) => {
    return (
        <div
            id="sheet-completed-content"
            // style={{
            //     padding: PADDING_MAIN,
            //     height: LAYOUT_HEIGHT,
            //     overflow: "auto",
            // }}
        >
            <Spin size="large" spinning={props.loading}>
                <Form
                    form={props.form}
                    layout="horizontal"
                    size="small"
                    labelCol={{ span: 6 }}
                    wrapperCol={{ span: 18 }}
                >
                    <OutsourcingWorkRatingReportHeader {...props} />
                    <OutsourcingWorkRatingReportBody {...props} />
                </Form>
            </Spin>
        </div>
    )
}
