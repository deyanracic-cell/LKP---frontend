import React from 'react'
import { PADDING_MAIN, LAYOUT_HEIGHT } from 'const/constants'
import {ScheduleDeliveryContainer} from 'containers/services/scheduledelivery'


function ScheduleDelivery() {

    return <div id="schedule-content" style={{ padding: PADDING_MAIN, height: LAYOUT_HEIGHT, overflow:"auto"}}>        
        <ScheduleDeliveryContainer />
        </div>
}

export default ScheduleDelivery
