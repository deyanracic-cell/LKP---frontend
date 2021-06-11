import React, { useState } from 'react'
import ParametersTableSupplierForm from 'components/services/undersupply/parametersTableSupplier'

function ParametersTableSupplierContainer(props: any) {
    return (
        <ParametersTableSupplierForm
            parametersVisible={props.parametersVisible}
            setParametersVisible={props.setParametersVisible}
        />
    )
}

export default ParametersTableSupplierContainer
