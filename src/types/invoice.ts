export interface IInvoiceItem {
    line: number
    product_name: string
    amount: number
    unit: string
}

export interface IInvoice {
    id: string
    number: string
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

export interface IRegisterProps {
    registers: [IRegister]
}

export type IRegisterInfoFormProps = {
    registerInfo: {
        sent: string
        accepted: string
        completed: string
        numberDocuments: string
        reportingDate: string
    }
    loading: boolean
    path: string
}
