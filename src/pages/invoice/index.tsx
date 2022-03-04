import React from 'react'
import { InvoiceContainer } from 'containers/services/invoice/invoice'
import { RegisterContainer } from 'containers/services/invoice/register'

export default function InvoicePage() {
    return (
        <div style={{ marginLeft: '250px' }}>
            <InvoiceContainer />
            <RegisterContainer />
        </div>
    )
}
