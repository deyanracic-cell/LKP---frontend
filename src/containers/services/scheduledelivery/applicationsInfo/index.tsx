import React, { Fragment, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { SCHEDULE_APPLICATIONS_INFORMATION_SUPPLIER } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import {authorizedServices, Services} from 'base/router' 
import ApplicationsInfoForm from 'components/services/scheduleDelivery/applicationsInfo'

function ScheduleApplicationsInfoContainer() {
    const user = useSelector(
        (state: IRootState) => state.user
    )
    const [applicationInfo, setApplicationInfo] = useState(applicationInfoDefault)
    const [loading, setLoading] = useState(false)

    const {
        response: applicationInformationResponse,
        performFetch: applicationInformationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATIONS_INFORMATION_SUPPLIER)

    useEffect(() => {
        getApplicationInformation()
    }, [user.currentSupplier.id])

    useEffect(() => {
        const checkResult = checkFetchResponse(applicationInformationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        setApplicationInfo(checkResult.data)
        setLoading(false)
    }, [applicationInformationResponse])

    function applicationInfoDefault() {
        return {
            // reportingDate: '--',
            creating: '--',
            toBeAgreed: '--',
            toBeAgreedSupplier: '--',
            toBeAgreedManager: '--',
            overdue: '--',
        }
    }

    const getApplicationInformation = () => {
        if (user.currentSupplier.id !== '') {
            setLoading(true)
            applicationInformationPerformFetch({
                parameters: [user.currentSupplier.id],
            })
        } else setApplicationInfo(applicationInfoDefault)
    }

    let authServices = authorizedServices(user.roles)
    return (
        <Fragment>
            {user.currentSupplier.value && (
                <ApplicationsInfoForm 
                applicationsInfo={applicationInfo} 
                loading={loading}
                path={authServices.get(Services.scheduleDelivery).path}
                supplier={user.currentSupplier.value}
                />
            )}
        </Fragment>
    )
}

export default ScheduleApplicationsInfoContainer
