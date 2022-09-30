import React from 'react'
import { Button, Card } from 'antd'
import './styles.css'
import { PenaltyInfoFormPropsType } from 'types'
import { NavLink } from 'react-router-dom'
import {authorizedServices, Services} from 'base/router' 
import { undersupplyApi } from 'api/undersupply/api'

export const PenaltyInfoForm: React.FC<PenaltyInfoFormPropsType> = (props) => {
    let authServices = authorizedServices(props.user.roles)
    const {
      data: penaltyInformationResponse,
      isFetching
    } = undersupplyApi.endpoints.getPenaltyInfo.useQuery(
      {supplierCode: props.user.currentSupplier.id}
    );
    return (
        <Card
            size="small"
            type="inner"
            loading={isFetching}
            className="undersupply-penalty-info"
        >
            <div className="div-heading">
                <div className="div-heading-name">{`РЕЕСТР ШТРАФОВ`}</div>
                <p>{penaltyInformationResponse?.data.reportingDate ? penaltyInformationResponse?.data.reportingDate  : "не найдено"}</p>
            </div>
            <table cellPadding={5} width={'100%'}>
                <thead>
                    <tr>
                        <td>Уровень сервиса чистый</td>
                        <td className="td-value">
                            {penaltyInformationResponse?.data.pureServiceLevel ? penaltyInformationResponse?.data.pureServiceLevel : '--' }
                        </td>
                    </tr>
                    <tr>
                        <td>Недопоставка товара на сумму</td>
                        <td className="td-value">
                            {penaltyInformationResponse?.data.undersupplyAmount ? penaltyInformationResponse?.data.undersupplyAmount : '--'}
                        </td>
                    </tr>
                    <tr>
                        <td>Штраф за недопоставку товара</td>
                        <td className="td-value">
                            {penaltyInformationResponse?.data.fineAmount ? penaltyInformationResponse?.data.fineAmount : '--'}
                        </td>
                    </tr>
                </thead>
            </table>
            {authServices.has(Services.penaltyregistry) ?
            <NavLink to={authServices.get(Services.penaltyregistry).path}>
                <Button
                    className="button-detail"
                    type="primary"
                    size="small"
                    block
                >
                    Подробнее
                </Button>
            </NavLink> 
            : ''}
        </Card>
    )
}
