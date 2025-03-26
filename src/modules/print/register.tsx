/* eslint-disable */

import { IRegisterItemsData } from "api/invoice/types"
import dayjs from "dayjs"
import { printPage } from "./utils"

export function printRegisterData(
    items: IRegisterItemsData[] | undefined,
    registerNumber: string,
    registerDate: string
) {
    const body = (
        <div>
            <h1>
                Реестр приходных накладных № {registerNumber} от {registerDate}
            </h1>
            <table>
                <thead>
                    <tr>
                        <th>№ п/п</th>
                        <th>№ приходной</th>
                        <th>Дата приходной</th>
                        <th>№ накладной</th>
                    </tr>
                </thead>
                <tbody>
                    {items?.map((i: IRegisterItemsData, index) => {
                        return (
                            <tr>
                                <td>{index + 1}</td>
                                <td>{i.invoiceNumber}</td>
                                <td>
                                    {dayjs(
                                        i.invoiceDate,
                                        "YYYY-MM-DDTHH:mm:ss"
                                    ).format("DD.MM.YYYY")}
                                </td>
                                <td>{i.supplierInvoiceNumber}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
    printPage("Реестр ПН", body)
}
