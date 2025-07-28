import { useDispatch } from "react-redux"
import { useCallback, useRef, useState } from "react"
import { SignUpForm } from "components/auth/signUp"
import { ProFormInstance } from "@ant-design/pro-components"
import { registrationApi } from "api/registrartion/api"
import { IRegisterPartnerRequest } from "api/registrartion/types"
import { openNotification } from "modules/common"
import Reaptcha from "reaptcha"
import { useNavigate } from "react-router-dom"
import { authActions } from "redux/actions"
import { lsSaveToken } from "modules/local_storage/token"
import { useSignUpFormFilters } from "containers/auth/signUp/useSignUpFormFilters"
import { Spin } from "antd/lib"
import { useInnFormHandler } from "./useInnFormHandler"
import { useCheckEmail } from "./useCheckEmail"
import { useCheckPhone } from "./useCheckPhone"

export const SignUpContainer = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { data: typeValues, isFetching: loadingTypeValues } =
        registrationApi.endpoints.getPartnerTypes.useQuery()
    const { data: waresGroup, isFetching: loadingWaresGroup } =
        registrationApi.endpoints.getWaresGroups.useQuery()
    const { data: services, isFetching: loadingServices } =
        registrationApi.endpoints.getServices.useQuery()

    const [registerPartnerFetch] =
        registrationApi.endpoints.registerPartner.useMutation()
    const [loading, setLoading] = useState(false)
    const [reCapthca, setReCapthca] = useState(false)
    const captchaRef = useRef<Reaptcha>(null)
    const formMapRef = useRef<
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        React.MutableRefObject<ProFormInstance<any> | undefined>[]
    >([])
    const { filteredServices, filteredWaresGroups, handleTypeChange } =
        useSignUpFormFilters(services, waresGroup?.data, formMapRef)

    const { loadingCheckEmail, checkHandleEmail, emailCheckError } =
        useCheckEmail()

    const { loadingCheckPhone, checkHandlePhone, phoneCheckError } =
        useCheckPhone(formMapRef)

    const {
        contactErrorInfo,
        loadingInfoByInn,
        updateContractStatusAndError,
        debouncedInnSearch,
    } = useInnFormHandler(formMapRef)
    const submitRegistration = useCallback(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        async (values: any) => {
            if (!reCapthca) {
                openNotification(
                    "error",
                    "Ошибка",
                    "Подтвердите, что вы не робот!"
                )
                setLoading(false)
                return
            }
            const data = {
                type: values.type,
                contract: values.contract,
                inn: String(values.inn),
                name: values.name,
                address: values.address,
                job: values.job,
                lastname: values.lastname,
                firstname: values.firstname,
                surname: values.surname,
                // phone: values.phone,
                phone: values.phone.replace(/\s/g, ""),
                email: values.email,
                password: values.password,
                waresGroup: values.waresGroup,
                services: values.services,
            } as IRegisterPartnerRequest

            setLoading(true)
            try {
                const response = await registerPartnerFetch(data).unwrap()
                const description = response.data.messages.join(". ")
                openNotification(
                    "success",
                    "Выполнено",
                    // "Запрос на регистрацию отправлен, о результатах сообщим на email! Вы можете авторизоваться и заполнить анкету поставщика"
                    description
                )
                // авторизовываем сразу пользователя
                await lsSaveToken({ data: response.tokens })
                dispatch(
                    authActions.setAuthInfo({
                        ...response.tokens,
                        tokenIsRefresh: false,
                    })
                )

                if (
                    values.type !== "outsourcing" &&
                    response.data.questionnaire
                ) {
                    navigate("/questionnaire", { replace: true })
                } else {
                    navigate("/", { replace: true })
                }

                Promise.resolve(true)
            } finally {
                setLoading(false)
            }
        },
        [navigate, reCapthca, registerPartnerFetch, dispatch]
    )

    return (
        <div className="sign-up-form-container">
            <Spin
                spinning={
                    loading ||
                    loadingTypeValues ||
                    loadingServices ||
                    loadingWaresGroup ||
                    loadingInfoByInn
                }
            >
                <SignUpForm
                    checkContact={updateContractStatusAndError}
                    contactErrorInfo={contactErrorInfo}
                    formMapRef={formMapRef}
                    debouncedInnSearch={debouncedInnSearch}
                    setLoading={setLoading}
                    submitRegistration={submitRegistration}
                    setReCapthca={setReCapthca}
                    captchaRef={captchaRef}
                    filteredServices={filteredServices}
                    filteredWaresGroups={filteredWaresGroups}
                    handleTypeChange={handleTypeChange}
                    typeValues={typeValues}
                    checkHandleEmail={checkHandleEmail}
                    loadingCheckEmail={loadingCheckEmail}
                    emailCheckError={emailCheckError}
                    loadingCheckPhone={loadingCheckPhone}
                    checkHandlePhone={checkHandlePhone}
                    phoneCheckError={phoneCheckError}
                />
            </Spin>
        </div>
    )
}
