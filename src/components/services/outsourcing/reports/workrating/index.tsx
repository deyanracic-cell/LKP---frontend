import { Form, Spin } from 'antd';
import { IOutsourcingWorkRatingCompletedReportProps } from 'types';

import { OutsourcingWorkRatingReportBody } from './body';
import { OutsourcingWorkRatingReportHeader } from './header';

import '../styles.css';

export const OutsourcingWorkRatingForm: React.FC<IOutsourcingWorkRatingCompletedReportProps> = (
    props: IOutsourcingWorkRatingCompletedReportProps,
) => {
    return (
        <div id="sheet-completed-content">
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
    );
};
