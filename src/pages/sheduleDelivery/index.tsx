import React from 'react'
import { PADDING_MAIN, LAYOUT_HEIGHT } from 'const/constants'
import SheduleDeliveryContainer from 'containers/services/sheduledelivery'


function SheduleDelivery() {

    return <div style={{ padding: PADDING_MAIN, height: LAYOUT_HEIGHT}}>        
        <SheduleDeliveryContainer />
        </div>
}

export default SheduleDelivery
