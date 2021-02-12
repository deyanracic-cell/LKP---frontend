export interface IUndersupply {
    currentSupplier: {
        id: string,
        value: string
    },
    status: {
        id: string,
        value: string
    },
    startDate: string,
    endDate: string,
    tableContent: {
        key: string
        orderDate: string
        orderNumber: string
        shop: string
        ttnNumber: string
        receiptDatePlan: string
        receiptDateFact: string
        name: string
        code: string
        manufacturer: string
        quantity: number
        sum: number
    } [],
    reasons: {
        id: string,
        value: string
    } [],
    loading: boolean,
}