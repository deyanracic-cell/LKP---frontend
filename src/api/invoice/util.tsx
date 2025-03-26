/* eslint-disable */

import dayjs from "dayjs"
import {
    IInvoiceApi,
    IInvoicesApi,
    IInvoicesResponse,
    IRegisterDataApi,
    IRegistersTable,
    IRegisterResponse,
    IRegisterHeaderApi,
} from "./types"
import { DateFormat } from "types"

const getRowData = (element: IInvoiceApi) => {
    const data: IInvoicesResponse = {
        key: element.id,
        id: element.id,
        number: element.number,
        date: dayjs(element.date, "YYYY-MM-DDTHH:mm:ss").format(
            DateFormat.toStringDDDot
        ),
        fullDate: element.date,
        sum: element.sum,
        vatAmount: element.vatAmount,
        supplierInvoiceNumber: element.supplierInvoiceNumber,
        supplierInvoiceDate: dayjs(
            element.supplierInvoiceDate,
            "YYYY-MM-DDTHH:mm:ss"
        ).format(DateFormat.toStringDDDot),
        supplierInvoiceSum: element.supplierInvoiceSum,
        supplierInvoiceVatAmount: element.supplierInvoiceVatAmount,
        firm: element.firm,
        city: element.city,
        store: element.store,
        storeFormat: element.storeFormat,
        storage: element.storage,
        errors: element.errors,
        status: element.status,
        paymentOrders: element.paymentOrders,
        paymentSuspended: element.paymentSuspended,
        payer: element.payer,
        items: element.items,
        orderNumber: element.orderNumber,
        orderDate: element.orderDate
            ? dayjs(element.orderDate, "YYYY-MM-DDTHH:mm:ss").format(
                  DateFormat.toStringDDDot
              )
            : "",
    }
    return data
}

export const getInvoicesTable = (data: IInvoicesApi) => {
    const tableContent: IInvoicesResponse[] = []
    data.invoices.forEach((element: IInvoiceApi, index) => {
        tableContent.push(getRowData(element))
    })
    return tableContent
}

export const getInvoiceTable = (data: IInvoiceApi) => {
    const tableContent: IInvoicesResponse = getRowData(data)
    return tableContent
}

export const getTableRegisterContent = (element: IRegisterDataApi) => {
    return {
        key: element.id,
        id: element.id,
        number: element.number,
        date: dayjs(element.date, "YYYY-MM-DDTHH:mm:ss").format(
            DateFormat.toStringDDDot
        ),
        status: element.status,
        completed: element.completed,
        numberDocuments: element.numberDocuments,
        errors: element.errors,
        dateStart: element.dateStart
            ? dayjs(element.dateStart, "YYYY-MM-DDTHH:mm:ss").format(
                  DateFormat.toStringDDDot
              )
            : "",
        percentReady:
            Math.round((element.completed / element.numberDocuments) * 100) +
            "%",
        editable: element.editable,
        items: element.items,
    } as IRegisterResponse
}

export const getTableRegistersHeaderContent = (element: IRegisterDataApi) => {
    return {
        key: element.id,
        id: element.id,
        number: element.number,
        date: dayjs(element.date, "YYYY-MM-DDTHH:mm:ss").format(
            DateFormat.toStringDDDot
        ),
        status: element.status,
        completed: element.completed,
        numberDocuments: element.numberDocuments,
        errors: element.errors,
        dateStart: element.dateStart
            ? dayjs(element.dateStart, "YYYY-MM-DDTHH:mm:ss").format(
                  DateFormat.toStringDDDot
              )
            : "",
        percentReady:
            Math.round((element.completed / element.numberDocuments) * 100) +
            "%",
        editable: element.editable,
    } as IRegistersTable
}

export const getRegistersRowData = (element: IRegisterHeaderApi) => {
    return {
        key: element.id,
        id: element.id,
        number: element.number,
        date: dayjs(element.date, "YYYY-MM-DDTHH:mm:ss").format(
            DateFormat.toStringDDDot
        ),
        status: element.status,
        completed: element.completed,
        numberDocuments: element.numberDocuments,
        errors: element.errors,
        dateStart: element.dateStart
            ? dayjs(element.dateStart, "YYYY-MM-DDTHH:mm:ss").format(
                  DateFormat.toStringDDDot
              )
            : "",
        percentReady:
            Math.round((element.completed / element.numberDocuments) * 100) +
            "%",
        editable: element.editable,
        // items: element.items
    } as IRegistersTable
}

export const getRegistersTable = (data: IRegisterHeaderApi[]) => {
    const tableContent: IRegistersTable[] = []
    let filterStatus: string[] = []
    data.forEach((element: IRegisterHeaderApi, index) => {
        tableContent.push(getRegistersRowData(element))

        //ЗАПОЛНЯЕМ ФИЛЬТРЫ
        if (!filterStatus.includes(element.status)) {
            filterStatus.push(element.status)
        }
    })
    return { tableContent: tableContent, filter: { status: filterStatus } }
}
