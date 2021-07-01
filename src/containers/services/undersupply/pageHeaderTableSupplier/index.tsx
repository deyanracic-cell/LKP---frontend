import React from 'react'
import PageHeaderTableSupplierForm from 'components/services/undersupply/pageHeaderTableSupplier'
import { PageHeaderTableSupplierContainerPropsType } from 'types'

function PageHeaderTableSupplierContainer(
    props: PageHeaderTableSupplierContainerPropsType
) {
    return (
        <PageHeaderTableSupplierForm
            setParametersVisible={props.setParametersVisible}
            refreshTableContent={props.refreshTableContent}
        />
    )
}

export default PageHeaderTableSupplierContainer
