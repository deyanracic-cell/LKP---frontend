import { ProFormInstance } from "@ant-design/pro-components"
import { formSupplierApi } from "api/formSupplier/api"
import { IBankData } from "api/formSupplier/types"
import { debounce } from "lodash"
import { useCallback, useEffect, useMemo } from "react"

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

    const fetchAndHandleBankData = useCallback(
        async (bik: string) => {
            try {
                await infoBankDataFetch(bik).unwrap()
            } catch {
                console.error("error fetching bank data")
            }
        },
        [infoBankDataFetch]
    )

    const debouncedAdditionalBikDataFetch = useMemo(() => {
        return debounce(fetchAndHandleBankData, 1000)
    }, [fetchAndHandleBankData])

    useEffect(() => {
        return () => {
            debouncedAdditionalBikDataFetch.cancel()
        }
    }, [debouncedAdditionalBikDataFetch])

    // для обновления полей формы Доп реквизиты (в банке)
    const updateFormFieldsFromBankData = useCallback(
        (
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
        },
        [infoBankData]
    )

    useEffect(() => {
        const formStepOne = formMapRef?.current[0]?.current
        if (formStepOne) {
            updateFormFieldsFromBankData(infoBankData?.data, formStepOne)
        }
    }, [infoBankData, formMapRef, updateFormFieldsFromBankData])

    return {
        debouncedAdditionalBikDataFetch,
        loadingAdditionalInfoBankData,
        debouncedAdditionalBikDataFetchCancel:
            debouncedAdditionalBikDataFetch.cancel,
    }
}
