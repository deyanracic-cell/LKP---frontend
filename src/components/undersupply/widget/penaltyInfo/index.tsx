import React from 'react'
import { Card } from 'antd'
import './styles.css'
import { WidgetPenaltyInfoFormPropsType } from 'types'

function WidgetPenaltyInfoForm(props: WidgetPenaltyInfoFormPropsType) {
    return (
        <Card
            size="small"
            type="inner"
            loading={props.loading}
            title="Реестр штрафов"
            extra={
                <a
                    className="widget-undersupply-penalty-info-href"
                    href="services/undersupply"
                >
                    Подробнее
                </a>
            }
            className="widget-undersupply-penalty-info"
        >
            <p>
                <u>{props.penaltyInfo.reportingDate}</u>
            </p>
            <p>{`Уровень сервиса чистый: ${props.penaltyInfo.pureServiceLevel}`}</p>
            <p>{`Недопоставка товара на сумму: ${props.penaltyInfo.undersupplyAmount}`}</p>
            <p>{`Штраф за недопоставку товара: ${props.penaltyInfo.fineAmount}`}</p>
        </Card>
    )
}

export default WidgetPenaltyInfoForm
