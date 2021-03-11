import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import MenuPenaltyRegistryForm from 'components/undersupply/menuPenaltyRegistry'

function MenuPenaltyRegistryContainer(props: any) {
    const [parametersVisible, setParametersVisible] = useState(false)

    const handleClick = (event: any) => {
        switch (event.key) {
            case 'param':
                if (parametersVisible) return
                setParametersVisible(true)
                break
            default:
                break
        }
    }

    return <MenuPenaltyRegistryForm />
}

export default MenuPenaltyRegistryContainer
