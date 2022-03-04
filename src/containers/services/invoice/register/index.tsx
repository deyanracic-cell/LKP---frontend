import { Register } from 'components/services/invoice/register'
import { IRegister } from 'types/invoice'
import React, { useState, useEffect, Fragment } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { fromPairs } from 'lodash'

export const RegisterContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const user = useSelector((state: IRootState) => state.user)

    const registers: [IRegister] = [
        {
            id: '',
            date: '',
            number: '10',
            status: 'согласование',
            completed: 2,
            errors: '',
        },
    ]

    return (
        <div id="div-common" className="div-table">
            <Fragment>
                <Register registers={registers} />
            </Fragment>
        </div>
    )
}
