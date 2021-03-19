import React, { useState } from 'react'
import MenuPenaltyRegistryForm from 'components/services/undersupply/menuPenaltyRegistry'
import { MenuPenaltyRegistryContainerPropsType } from 'types'

function MenuPenaltyRegistryContainer(
    props: MenuPenaltyRegistryContainerPropsType
) {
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

    return (
        <MenuPenaltyRegistryForm
            parametersVisible={parametersVisible}
            setParametersVisible={setParametersVisible}
            handleClick={handleClick}
            period={props.period}
            setPeriod={props.setPeriod}
        />
    )
}

export default MenuPenaltyRegistryContainer
