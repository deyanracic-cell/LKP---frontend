import React from 'react'
import { Card } from 'antd'
import './styles.css'
import { PenaltyInfoFormPropsType } from 'types'

function PenaltyInfoForm(props: PenaltyInfoFormPropsType) {
    return (
        <Card
            size="small"
            type="inner"
            loading={props.loading}
            title="Реестр штрафов"
            extra={
                <a
                    className="undersupply-penalty-info-href"
                    onClick={props.onClickHandler}
                    href="/services/undersupply/penaltyregistry"
                >
                    Подробнее
                </a>
            }
            className="undersupply-penalty-info"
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

export default PenaltyInfoForm
