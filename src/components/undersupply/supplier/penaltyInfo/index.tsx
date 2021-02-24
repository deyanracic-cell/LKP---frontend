import { PageHeader, Button, Descriptions } from 'antd';
import React from 'react';
import {PenaltyInfoFormPropsType} from "types";

function PenaltyInfoForm(props: PenaltyInfoFormPropsType) {
    return (
        <div className="site-page-header-ghost-wrapper">
            <PageHeader
                ghost={false}
                title={`По состоянию на ${props.penaltyInfo.reportingDate}:`}
                //subTitle="По состоянию на январь 2021:"
                extra={[
                    <Button key="1" type="primary">
                        Детализация
                    </Button>,
                ]}
            >
                <Descriptions size="small" column={3}>
                    <Descriptions.Item label="Уровень сервиса">{props.penaltyInfo.pureServiceLevel}</Descriptions.Item>
                    <Descriptions.Item label="Сумма недопоставки">{props.penaltyInfo.undersupplyAmount}</Descriptions.Item>
                    <Descriptions.Item label="Сумма штрафа ">{props.penaltyInfo.fineAmount}</Descriptions.Item>
                </Descriptions>
            </PageHeader>
        </div>
    )
}

export default PenaltyInfoForm