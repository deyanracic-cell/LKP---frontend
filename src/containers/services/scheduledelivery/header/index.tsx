import React, { useState } from 'react'
import PageHeaderScheduleDeliveryForm from 'components/services/scheduledelivery/header'
import {
    PageHeaderScheduleDeliveryContainerPropsType,
    mapPeriodsSchedule, PeriodsSchedule
} from 'types'
import { useDispatch } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'

function PageHeaderScheduleDeliveryContainer(
    props: PageHeaderScheduleDeliveryContainerPropsType
) {
    const dispatch = useDispatch()
    const [selectedTags, setSelectedTags] = useState(PeriodsSchedule.week)

    const handleChangeTagsPeriod = (e:any) => {
        // if (checked)  { 
        //@ts-ignore
            setSelectedTags(e.target.value)  
            dispatch(
                scheduleDeliveryActions.setPeriod((mapPeriodsSchedule().get(e.target.value)))
            )
        // }
    }

    return (
        <PageHeaderScheduleDeliveryForm
            setParametersVisible={props.setParametersVisible}
            refreshTableScheduleCommon={props.refreshTableScheduleCommon}
            user={props.user}
            handleChangeTagsPeriod={handleChangeTagsPeriod}
            selectedTags={selectedTags}
        />
    )
}

export default PageHeaderScheduleDeliveryContainer
