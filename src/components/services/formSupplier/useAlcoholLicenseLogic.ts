import { useCallback, useEffect, useState } from "react"
import { IValueLabelAlco } from "api/formSupplier/types"
import { ALCOHOLIC_PRODUCTS_CONFIG } from "./const"

interface IWaresGroup {
    waresFood: string
    groupType: number
    segmentType: string
    priority: boolean
    status: string
}

export const useAlcoholLicenseLogic = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
) => {
    const [isAlco, setIsAlco] = useState<undefined | number>(undefined)
    const optionsDisabledAlco = useCallback(
        (
            options: IValueLabelAlco[] | undefined,
            alcoIs: number | undefined
        ) => {
            return options
                ? options.map((segment) => {
                      return {
                          label: segment.label,
                          value: segment.value,
                          disabled: !alcoIs
                              ? ALCOHOLIC_PRODUCTS_CONFIG.GROUP_IDS_REQUIRING_LICENSE.includes(
                                    segment.value
                                )
                              : false,
                      }
                  })
                : []
        },
        [formMapRef, isAlco]
    )

    // сбрасываем segmentType при изменении isAlco
    useEffect(() => {
        if (formMapRef.current) {
            const waresGroups =
                formMapRef.current[0].current.getFieldValue("waresGroups")
            if (waresGroups) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const resetAlcoSelectedSegment = waresGroups.map(
                    (s: IWaresGroup) => {
                        if (
                            s.groupType ===
                            ALCOHOLIC_PRODUCTS_CONFIG.CATEGORY_ID
                        ) {
                            return {
                                ...s,
                                segmentType:
                                    ALCOHOLIC_PRODUCTS_CONFIG.GROUP_IDS_REQUIRING_LICENSE.includes(
                                        s.segmentType
                                    ) && !isAlco
                                        ? undefined
                                        : s.segmentType,
                            }
                        }
                        return s
                    }
                )
                formMapRef.current[0].current.setFieldsValue({
                    waresGroups: resetAlcoSelectedSegment,
                })
            }
        }
    }, [isAlco])
    return { isAlco, setIsAlco, optionsDisabledAlco }
}
