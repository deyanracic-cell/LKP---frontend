import React from 'react'
import { PADDING_MAIN, LAYOUT_HEIGHT } from 'const/constants'
import {ScheduleDeliveryContainer} from 'containers/services/scheduledelivery'


function ScheduleDelivery() {

    return <div style={{ padding: PADDING_MAIN, height: LAYOUT_HEIGHT}}>        
        <ScheduleDeliveryContainer />
        </div>
}

export default ScheduleDelivery
