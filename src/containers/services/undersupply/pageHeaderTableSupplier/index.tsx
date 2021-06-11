import React from 'react'
import PageHeaderTableSupplierForm from 'components/services/undersupply/pageHeaderTableSupplier'

function PageHeaderTableSupplierContainer(props: any) {
    return (
        <PageHeaderTableSupplierForm
            setParametersVisible={props.setParametersVisible}
        />
    )
}

export default PageHeaderTableSupplierContainer
