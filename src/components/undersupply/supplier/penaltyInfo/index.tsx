import { PageHeader, Button, Descriptions } from 'antd';
import React from 'react';

function PenaltyInfoForm(props: any) {
    return (
        <div className="site-page-header-ghost-wrapper">
            <PageHeader
                ghost={false}
                title="По состоянию на январь 2021:"
                //subTitle="По состоянию на январь 2021:"
                extra={[
                    <Button key="1" type="primary">
                        Детализация
                    </Button>,
                ]}
            >
                <Descriptions size="small" column={3}>
                    <Descriptions.Item label="Уровень сервиса">70.5%</Descriptions.Item>
                    <Descriptions.Item label="Сумма недопоставки">11 866 921,56 руб.</Descriptions.Item>
                    <Descriptions.Item label="Сумма штрафа ">445 684,20 руб.</Descriptions.Item>
                </Descriptions>
            </PageHeader>
        </div>
    )
}

export default PenaltyInfoForm