import React, { useState, useEffect, Fragment } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'

export const ScheduleDeliveryContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const user = useSelector((state: IRootState) => state.user)

    return (
        <div id="div-common" className="div-table">
            <Fragment>
                <div></div>
            </Fragment>
        </div>
    )
}
