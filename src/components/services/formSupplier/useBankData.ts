import { ProFormInstance } from "@ant-design/pro-components"
import { formSupplierApi } from "api/formSupplier/api"
import { IBankData } from "api/formSupplier/types"
import { debounce } from "lodash"
import { useCallback, useEffect, useMemo } from "react"
import { validateBikOnChange } from "utils/validationRules"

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

    // для обновления полей формы (корр счет и в банке)
    const updateFormFieldsFromBankData = (
        bankData: IBankData | undefined,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        formStepOne: ProFormInstance<any> | undefined
    ) => {
        if (infoBankData && formStepOne) {
            formStepOne.setFieldsValue({
                correspondentAccount: bankData?.data?.data.correspondent_account
                    ? bankData?.data?.data?.correspondent_account
                    : "",
                bank: bankData?.data?.value ? bankData?.data?.value : "",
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

    const debouncedBikDataFetch = useMemo(() => {
        return debounce(fetchAndHandleBankData, 1000)
    }, [fetchAndHandleBankData])

    const handleBikDataFetch = useCallback(
        (bik: string) => {
            if (validateBikOnChange(bik)) {
                debouncedBikDataFetch(bik)
            } else {
                debouncedBikDataFetch.cancel()
            }
        },
        [debouncedBikDataFetch]
    )

    useEffect(() => {
        updateFormFieldsFromBankData(
            infoBankData?.data,
            formMapRef?.current[0]?.current
        )
    }, [formMapRef, infoBankData, debouncedBikDataFetch])

    useEffect(() => {
        return () => {
            debouncedBikDataFetch.cancel()
        }
    }, [debouncedBikDataFetch])

    return {
        loadingInfoBankData,
        handleBikDataFetch,
    }
}
