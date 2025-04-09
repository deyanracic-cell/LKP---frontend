import { ProFormInstance } from "@ant-design/pro-components"
import { formSupplierApi } from "api/formSupplier/api"
import { IBankData } from "api/formSupplier/types"
import { debounce } from "lodash"
import { useCallback, useEffect, useMemo } from "react"

export const useBankData = (
    formMapRef: React.MutableRefObject<
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        React.MutableRefObject<ProFormInstance<any> | undefined>[]
    >
) => {
    const [
        infoBankDataFetch,
        { data: infoBankData, isFetching: loadingInfoBankData },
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

    const debouncedBikDataFetch = useMemo(() => {
        return debounce(fetchAndHandleBankData, 1000)
    }, [fetchAndHandleBankData])

    useEffect(() => {
        return () => {
            debouncedBikDataFetch.cancel()
        }
    }, [debouncedBikDataFetch])

    // для обновления полей формы (корр счет и в банке)
    const updateFormFieldsFromBankData = useCallback(
        (
            bankData: IBankData | undefined,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formStepOne: ProFormInstance<any> | undefined
        ) => {
            if (infoBankData && formStepOne) {
                formStepOne.setFieldsValue({
                    correspondentAccount: bankData?.data?.data
                        .correspondent_account
                        ? bankData?.data?.data?.correspondent_account
                        : "",
                    bank: bankData?.data?.value ? bankData?.data?.value : "",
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
        debouncedBikDataFetch,
        loadingInfoBankData,
        debouncedBikDataFetchCancel: debouncedBikDataFetch.cancel,
    }
}
