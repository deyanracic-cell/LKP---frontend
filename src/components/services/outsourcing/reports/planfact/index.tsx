/* eslint-disable */

import { Form, Spin } from 'antd';
import { IOutsourcingPlanFactReportProps } from 'types';
import '../styles.css';
import { OutsourcingPlanFactReportHeader } from './header';
import { OutsourcingPlanFactReportBody } from './body';

export const OutsourcingPlanFactReportForm: React.FC<IOutsourcingPlanFactReportProps> = (
    props: IOutsourcingPlanFactReportProps,
) => {
    return (
        <div id="plan-fact-content">
            <Spin size="large" spinning={props.loading}>
                <Form
                    form={props.form}
                    layout="horizontal"
                    size="small"
                    labelCol={{ span: 6 }}
                    wrapperCol={{ span: 18 }}
                >
                    <OutsourcingPlanFactReportHeader {...props} />
                    <OutsourcingPlanFactReportBody {...props} />
                </Form>
            </Spin>
        </div>
    );
};
