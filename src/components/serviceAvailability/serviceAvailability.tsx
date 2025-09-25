import { FC } from 'react';

import { Layout, Result } from 'antd';

import './styles.css';

const { Content } = Layout;

interface IServiceAvailabilityProps {
    title: string;
    subTitle?: string;
}

const ServiceAvailability: FC<IServiceAvailabilityProps> = ({
    title,
    subTitle = 'Попробуйте позднее. Либо обратитесь в тех. поддержку',
}) => {
    return (
        <Layout>
            <Content className="ServiceAvailability__error_wrapper">
                <Result status="500" title={title || ''} subTitle={subTitle} />
            </Content>
        </Layout>
    );
};

export default ServiceAvailability;
