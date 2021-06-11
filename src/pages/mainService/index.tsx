import React, { Fragment } from 'react'
import PenaltyInfoContainer from 'containers/services/undersupply/penaltyInfo'
import ServicesListContainer from 'containers/services/undersupply/servicesList'
import ReportsListContainer from '../../containers/services/undersupply/reportsList'

function MainServicePage() {
    return (
        <Fragment>
            <PenaltyInfoContainer />
            <ServicesListContainer />
            <ReportsListContainer />
        </Fragment>
    )
}

export default MainServicePage
