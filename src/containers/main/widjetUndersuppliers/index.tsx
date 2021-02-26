import React, { Fragment } from 'react'
import { Card } from 'antd'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import PenaltyInfoContainer from 'containers/undersupply/supplier/penaltyInfo'
import './styles.css'

export const WidjetUndersuppliersContainer: React.FC = () => {
    const currentSupplier = useSelector(
        (state: IRootState) => state.undersupply.currentSupplier
    )

    const { Meta } = Card
    console.log('Нарисовался виджет Недопоставки', currentSupplier.value)

    return (
        <Fragment>
            {currentSupplier.value ? (
                <div className="widjet-undersuppliers">
                    <Card
                        hoverable
                        cover={
                            <PenaltyInfoContainer
                                currentSupplier={currentSupplier}
                            />
                        }
                    >
                        <Meta description="Недопоставки" />
                    </Card>
                </div>
            ) : (
                <Fragment></Fragment>
            )}
        </Fragment>
    )
}
