import React from 'react'
import { Modal, Button } from 'antd'

function ParametersTableSupplierForm(props: any) {
    return (
        <Modal
            title="ОТБОРЫ"
            //centered={true}
            visible={props.parametersVisible}
            onCancel={() => {
                props.setParametersVisible(false)
            }}
        >
            <p>Some contents...</p>
            <p>Some contents...</p>
            <p>Some contents...</p>
        </Modal>
    )
}

export default ParametersTableSupplierForm
