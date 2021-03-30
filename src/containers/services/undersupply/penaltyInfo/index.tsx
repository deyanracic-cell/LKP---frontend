import React, { Fragment, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER } from 'modules/endpoints'
import PenaltyInfoForm from 'components/services/undersupply/penaltyInfo'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'

function PenaltyInfoContainer() {
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.current_supplier
    )
    const [penaltyInfo, setPenaltyInfo] = useState(penaltyInfoDefault)
    const [loading, setLoading] = useState(false)

    const {
        response: penaltyInformationResponse,
        performFetch: penaltyInformationPerformFetch,
    } = useFetch(UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER)

    useEffect(() => {
        getPenaltyInformation()
    }, [currentSupplier.id])

    useEffect(() => {
        const checkResult = checkFetchResponse(penaltyInformationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        setPenaltyInfo(checkResult.data)
        setLoading(false)
    }, [penaltyInformationResponse])

    function penaltyInfoDefault() {
        return {
            reportingDate: '--',
            undersupplyAmount: '--',
            fineAmount: '--',
            pureServiceLevel: '--',
        }
    }

    const getPenaltyInformation = () => {
        if (currentSupplier.id !== '') {
            setLoading(true)
            penaltyInformationPerformFetch({
                parameters: [currentSupplier.id],
            })
        } else setPenaltyInfo(penaltyInfoDefault)
    }

    return (
        <Fragment>
            {currentSupplier.value && (
                <PenaltyInfoForm penaltyInfo={penaltyInfo} loading={loading} />
            )}
        </Fragment>
    )
}

export default PenaltyInfoContainer
