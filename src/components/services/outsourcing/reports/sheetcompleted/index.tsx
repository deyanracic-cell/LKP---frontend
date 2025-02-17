/* eslint-disable */

import { Form, Spin } from "antd"
import { IOutsourcingSheetCompletedReportProps } from "types"
import "../styles.css"
import { OutsourcingSheetCompletedReportHeader } from "./header"
import { LAYOUT_HEIGHT, PADDING_MAIN } from "const/constants"
import { OutsourcingSheetCompletedReportBody } from "./body"

export const OutsourcingSheetCompletedReportForm: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    return (
        <div
            className="OutsourcingSheetCompletedReportForm"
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
                    <OutsourcingSheetCompletedReportHeader {...props} />
                    <OutsourcingSheetCompletedReportBody {...props} />
                </Form>
            </Spin>
        </div>
    )
}
