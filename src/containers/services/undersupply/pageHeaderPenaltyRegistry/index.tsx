import React from 'react'
import PageHeaderPenaltyRegistryForm from 'components/services/undersupply/pageHeaderPenaltyRegistry'
import { PageHeaderTableSupplierContainerPropsType } from 'types'

function PageHeaderPenaltyRegistryContainer(
    props: PageHeaderTableSupplierContainerPropsType
) {
    return (
        <PageHeaderPenaltyRegistryForm
            setParametersVisible={props.setParametersVisible}
            refreshTableContent={props.refreshTableContent}
        />
    )
}

export default PageHeaderPenaltyRegistryContainer
