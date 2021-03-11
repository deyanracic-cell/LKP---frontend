import React, { Fragment, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import api from 'modules/api'
import { UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER } from 'modules/endpoints'
import PenaltyInfoForm from 'components/undersupply/penaltyInfo'
import { servicesActions } from 'redux/actions'

function PenaltyInfoContainer() {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.current_supplier
    )
    const [penaltyInfo, setPenaltyInfo] = useState(penaltyInfoDefault)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (currentSupplier.id !== '') {
            setLoading(true)
            setPenaltyInformation(currentSupplier.id)
        } else setPenaltyInfo(penaltyInfoDefault)
    }, [currentSupplier.id])

    function penaltyInfoDefault() {
        return {
            reportingDate: '--',
            undersupplyAmount: '--',
            fineAmount: '--',
            pureServiceLevel: '--',
        }
    }

    async function getPenaltyInformation(supplierCode: string) {
        let info = penaltyInfoDefault()
        await api
            .fetch(UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER, [supplierCode])
            .then((resp) => {
                info.reportingDate = resp.data.reportingDate
                info.undersupplyAmount = resp.data.undersupplyAmount
                info.fineAmount = resp.data.fineAmount
                info.pureServiceLevel = resp.data.pureServiceLevel
            })
            .catch(() => {})
        return info
    }

    function setPenaltyInformation(supplierCode: string) {
        getPenaltyInformation(supplierCode)
            .then((info) => {
                setPenaltyInfo(info)
                setLoading(false)
            })
            .catch(() => {
                setLoading(false)
            })
    }

    function onClickHandler() {
        // dispatch(servicesActions.setPenaltyRegistryVisible(true))
    }

    return (
        <Fragment>
            {currentSupplier.value && (
                <PenaltyInfoForm
                    penaltyInfo={penaltyInfo}
                    loading={loading}
                    onClickHandler={onClickHandler}
                />
            )}
        </Fragment>
    )
}

export default PenaltyInfoContainer
