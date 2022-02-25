import { NullComparator } from 'ag-grid-community/dist/lib/filter/provided/scalarFilter'
import { SrvRecord } from 'dns'

export interface IInvoiceItem {
    line: number
    product_name: string
    amount: number
    unit: string
}

export interface IInvoice {
    id: string
    number: number
    date: string
    sum: number
    vat_amount: number
    firm: string
    items: [IInvoiceItem] | null
}

export interface IRegister {
    id: string
    number: string
    date: string
    status: string
    completed: number
    errors: string
}

export interface IInvoiceProps {
    invoices: [IInvoice]
}
