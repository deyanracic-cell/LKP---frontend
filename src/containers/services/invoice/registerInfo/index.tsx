import React, { Fragment, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { INVOICE_REGISTER_INFORMATION } from 'modules/endpoints'
import { objToQueryString, useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import { authorizedServices, Services } from 'base/router'
import { RegisterInfoForm } from 'components/services/invoice/registerInfo'

export const RegisterInfoContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    const [registerInfo, setRegisterInfo] = useState(registerInfoDefault)
    const [loading, setLoading] = useState(false)

    const {
        response: registerInformationResponse,
        performFetch: registerInformationPerformFetch,
    } = useFetch(INVOICE_REGISTER_INFORMATION)

    useEffect(() => {
        getRegisterInformation()
    }, [user.currentSupplier.id])

    useEffect(() => {
        const checkResult = checkFetchResponse(registerInformationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        setRegisterInfo(checkResult.data)
        setLoading(false)
    }, [registerInformationResponse])

    function registerInfoDefault() {
        return {
            sent: '--',
            accepted: '--',
            completed: '--',
            numberDocuments: '--',
            reportingDate: '--',
        }
    }

    const getRegisterInformation = () => {
        if (user.currentSupplier.id !== '') {
            setLoading(true)
            
            const queryString = objToQueryString({
                supplier_id: user.currentSupplier.id
            });
            registerInformationPerformFetch({
                parameters: ['/?'+queryString],
            })
        } else setRegisterInfo(registerInfoDefault)
    }

    let authServices = authorizedServices(user.roles)
    return (
        <Fragment>
            {user.currentSupplier.value && (
                <RegisterInfoForm
                    registerInfo={registerInfo}
                    loading={loading}
                    path={authServices.get(Services.invoice).path}
                />
            )}
        </Fragment>
    )
}
