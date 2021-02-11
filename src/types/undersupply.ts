export interface IUndersupply {
    currentSupplier: {
        id: string,
        value: string
    },
    tableContent: {
        key: string
        orderDate: string
        orderNumber: string
        shop: string
        ttnNumber: string
        receiptDatePlan: string
        receiptDateFact: string
        name: string
        code: number
        manufacturer: string
        quantity: number
        sum: number
    } [],
    reasons: {
        id: string,
        value: string
    } [],
}