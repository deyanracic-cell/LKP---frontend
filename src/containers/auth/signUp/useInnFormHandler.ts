import { ProFormInstance } from "@ant-design/pro-components"
import { IPartnerInfoByInnData } from "api/registrartion/types"
import { useCallback, useEffect, useMemo, useState } from "react"
import { IContactErrorInfo } from "types"
import { debounce } from "lodash"
import { openNotification } from "modules/common"
import { registrationApi } from "api/registrartion/api"

export const useInnFormHandler = (
    formMapRef: React.MutableRefObject<
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        React.MutableRefObject<ProFormInstance<any> | undefined>[]
    >
) => {
    const [
        infoByInnPerformFetch,
        { data: infoByInn, isFetching: loadingInfoByInn },
    ] = registrationApi.endpoints.getPartnerInfoByInn.useLazyQuery()

    const [contactErrorInfo, setContactErrorInfo] = useState<IContactErrorInfo>(
        {
            message: "",
            visible: false,
        }
    )
    // для проверки статуса договора и вывода сообщения
    const updateContractStatusAndError = useCallback(
        (contactValue: number) => {
            const isSupplier = infoByInn?.data?.isSupplier
            if (contactValue === 0 && isSupplier === false) {
                // если выбран заключен договор, но в базе 1с его нет, то
                setContactErrorInfo({
                    visible: true,
                    message:
                        "“У вас не заключен договор с Самбери/РазДва/Близкий. Проверьте ИНН или измените значение на “Не заключен договор“",
                })
            } else if (contactValue === 1 && isSupplier === true) {
                // если выбран не заключен договор, но в базе 1с его есть, то
                setContactErrorInfo({
                    visible: true,
                    message:
                        "“У вас заключен договор с Самбери/РазДва/Близкий. Проверьте ИНН или измените значение на “Заключен договор“",
                })
            } else {
                // если не выбран ни один договор, то заполняем его из запроса
                if (isSupplier === true) {
                    formMapRef?.current[0].current?.setFieldValue("contract", 0)
                } else if (isSupplier === false) {
                    formMapRef?.current[0].current?.setFieldValue("contract", 1)
                }
                setContactErrorInfo({
                    visible: false,
                    message: "",
                })
            }
        },
        [infoByInn, setContactErrorInfo, formMapRef]
    )

    // для обновления полей формы (имя, адрес)
    const updateFormFieldsFromInnData = useCallback(
        (
            innData: IPartnerInfoByInnData | undefined,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formStepOne: ProFormInstance<any> | undefined
        ) => {
            if (innData && formStepOne) {
                formStepOne.setFieldsValue({
                    name: innData.shortName,
                    address: innData.address,
                })
            } else if (innData === null && formStepOne) {
                formStepOne.setFieldsValue({
                    name: "",
                    address: "",
                })
            }
        },
        [infoByInn, formMapRef]
    )

    // основная функция для обработки изменения ИНН
    const fetchAndHandleInnData = useCallback(
        async (inn: string) => {
            try {
                const res = await infoByInnPerformFetch(inn).unwrap()
                // если с инн уже была регистрация, то просто выводим уведомление, не блокируя шаг формы
                if (res.data?.isSupplier) {
                    openNotification(
                        "info",
                        "ИНН",
                        "Контрагент с таким ИНН уже зарегистрирован в системе"
                    )
                }
            } catch (error) {
                openNotification("error", "Ошибка", `${error}`)
            }
        },
        [updateFormFieldsFromInnData, updateContractStatusAndError, formMapRef]
    )
    // debounce-функция для обработки изменения ИНН
    const debouncedInnSearch = useMemo(() => {
        return debounce(fetchAndHandleInnData, 1000)
    }, [fetchAndHandleInnData])

    useEffect(() => {
        const formStepOne = formMapRef?.current[0]?.current
        if (formStepOne) {
            updateFormFieldsFromInnData(infoByInn?.data, formStepOne)
            const contactValue: number = formStepOne?.getFieldValue("contract")
            updateContractStatusAndError(contactValue)
        }
    }, [infoByInn, debouncedInnSearch])

    return {
        contactErrorInfo,
        loadingInfoByInn,
        updateContractStatusAndError,
        debouncedInnSearch,
    }
}
