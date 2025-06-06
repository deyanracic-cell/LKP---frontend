import { IAvailableStores } from "types"

export const checkSelectedStores = (
    filterStores: IAvailableStores[],
    checkStores: string[]
) => {
    const selectedStores: IAvailableStores[] = []

    filterStores.forEach((element: IAvailableStores) => {
        if (checkStores.includes(element.id)) {
            selectedStores.push(element)
        }
    })

    return selectedStores
}
