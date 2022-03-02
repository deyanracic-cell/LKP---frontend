import React from 'react'
import { PADDING_MAIN, LAYOUT_HEIGHT } from 'const/constants'
import {UndersupplyReportContainer} from 'containers/services/undersupplyReport/reportInfo'


function UndersupplyReport() {

    return <div style={{ padding: PADDING_MAIN, height: LAYOUT_HEIGHT}}>        
        <UndersupplyReportContainer />
        </div>
}

export default UndersupplyReport
