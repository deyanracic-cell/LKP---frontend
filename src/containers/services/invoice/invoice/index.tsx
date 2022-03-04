import { Invoice } from 'components/services/invoice/invoice'
import { IInvoice } from 'types/invoice'
import React, { useState, useEffect, Fragment } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { fromPairs } from 'lodash'

export const InvoiceContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const user = useSelector((state: IRootState) => state.user)

    const invoices: [IInvoice] = [
        {
            id: '',
            number: '1',
            date: '',
            sum: 100,
            vat_amount: 10,
            firm: 'OOO',
            items: null,
        },
    ]

    return (
        <div id="div-common" className="div-table">
            <Fragment>
                <Invoice invoices={invoices} />
            </Fragment>
        </div>
    )
}
