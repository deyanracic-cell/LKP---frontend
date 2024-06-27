import React from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import ApplicationsInfoForm from 'components/services/scheduleDelivery/applicationsInfo'

export const ScheduleApplicationsInfoContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    return (
        <>
            {user.currentSupplier.value && <ApplicationsInfoForm user={user} />}
        </>
    )
}
