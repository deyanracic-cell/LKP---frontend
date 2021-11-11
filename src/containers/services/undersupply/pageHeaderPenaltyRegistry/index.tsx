import React from 'react'
import PageHeaderPenaltyRegistryForm from 'components/services/undersupply/pageHeaderPenaltyRegistry'
import { PageHeaderPenaltyRegistryPropsType } from 'types'

function PageHeaderPenaltyRegistryContainer(
    props: PageHeaderPenaltyRegistryPropsType
) {
    return (
        <PageHeaderPenaltyRegistryForm
            setParametersVisible={props.setParametersVisible}
            refreshTableContent={props.refreshTableContent}
            user={props.user}
        />
    )
}

export default PageHeaderPenaltyRegistryContainer
