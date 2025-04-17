import { ProFormInstance } from "@ant-design/pro-components"
import { formSupplierApi } from "api/formSupplier/api"
import { IBankData } from "api/formSupplier/types"
import { debounce } from "lodash"
import { useCallback, useEffect, useMemo } from "react"
import { validateBikOnChange } from "utils/validationRules"

export const useBankAdditionalDetailsData = (
    formMapRef: React.MutableRefObject<
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        React.MutableRefObject<ProFormInstance<any> | undefined>[]
    >
) => {
    const [
        infoBankDataFetch,
        { data: infoBankData, isFetching: loadingAdditionalInfoBankData },
    ] = formSupplierApi.endpoints.getBankData.useLazyQuery()

    // для обновления полей формы Доп реквизиты (в банке)
    const updateFormFieldsFromBankData = (
        bankData: IBankData | undefined,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        formStepOne: ProFormInstance<any> | undefined
    ) => {
        if (infoBankData && formStepOne) {
            formStepOne.setFieldsValue({
                additionalBank: bankData?.data?.value
                    ? bankData?.data?.value
                    : "",
            })
        }
    }
    const fetchAndHandleBankData = useCallback(
        async (bik: string) => {
            try {
                await infoBankDataFetch(bik).unwrap()
            } catch {
                console.error("error fetching bank data")
            }
        },
        [infoBankDataFetch, formMapRef, updateFormFieldsFromBankData]
    )

    const debouncedAdditionalBikDataFetch = useMemo(() => {
        return debounce(fetchAndHandleBankData, 1000)
    }, [fetchAndHandleBankData])

    const handleAdditionalBikDataFetch = useCallback(
        (bik: string) => {
            if (validateBikOnChange(bik)) {
                debouncedAdditionalBikDataFetch(bik)
            } else {
                debouncedAdditionalBikDataFetch.cancel()
            }
        },
        [debouncedAdditionalBikDataFetch]
    )

    useEffect(() => {
        updateFormFieldsFromBankData(
            infoBankData?.data,
            formMapRef?.current[0]?.current
        )
    }, [infoBankData, formMapRef, debouncedAdditionalBikDataFetch])

    useEffect(() => {
        return () => {
            debouncedAdditionalBikDataFetch.cancel()
        }
    }, [debouncedAdditionalBikDataFetch])
    return {
        handleAdditionalBikDataFetch,
        loadingAdditionalInfoBankData,
    }
}
