import { useEffect, useState} from 'react'
import { TableScheduleCondContainerPropsType } from 'types'
import TableScheduleConditions from 'components/services/scheduledelivery/body/conditions/scheduleConditions'
export function TableScheduleConditionsContainer (
    props: TableScheduleCondContainerPropsType
    ) {
    const [scroll, setScroll] = useState(0);
    
    useEffect(() => {
        let hgScroll = props.getHeightSCroll('schedule-conditions-table')  
        setScroll(hgScroll)
    })
    return (        
            <TableScheduleConditions
                tableContent={props.tableContent}
                getHeightSCroll={props.getHeightSCroll}
                loading={props.loading}
                getColumnSearchProps={props.getColumnSearchProps}
                scroll={scroll}
            />
    )
}

