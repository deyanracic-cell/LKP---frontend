/* eslint-disable */

import { shallowEqual, useSelector, useDispatch } from "react-redux"
import { selectUserState } from "selectors/layout"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { SignUpForm } from "components/auth/signUp"
import { ProFormInstance } from "@ant-design/pro-components"
import { registrationApi } from "api/registrartion/api"
import { IRegisterPartnerRequest } from "api/registrartion/types"
import { openNotification } from "modules/common"
import Reaptcha from "reaptcha"
import { useNavigate } from "react-router-dom"
import { authActions } from "redux/actions"
import { lsSaveToken } from "modules/local_storage/token"
import { debounce } from "lodash"

export interface IContactErrorInfo {
    message: string
    visible: boolean
}
export const SignUpContainer = () => {
    const userState = useSelector(selectUserState, shallowEqual)
    const [loading, setLoading] = useState(false)
    const [reCapthca, setReCapthca] = useState(false)
    const captchaRef = useRef<Reaptcha>(null)
    const [contactErrorInfo, setContactErrorInfo] = useState<IContactErrorInfo>(
        {
            message: "",
            visible: false,
        }
    )
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const formMapRef = useRef<
        React.MutableRefObject<ProFormInstance<any> | undefined>[]
    >([])

    const [
        infoByInnPerformFetch,
        { data: infoByInn, isFetching: loadingInfoByInn },
    ] = registrationApi.endpoints.getPartnerInfoByInn.useLazyQuery()

    const [registerPartnerFetch] =
        registrationApi.endpoints.registerPartner.useMutation()

    const submitRegistration = useCallback(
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
                phone: values.phone,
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

                if (response.data.questionnaire) {
                    navigate("/questionnaire", { replace: true })
                }

                return Promise.resolve(true)
            } finally {
                setLoading(false)
            }
        },
        [navigate, reCapthca, registerPartnerFetch, dispatch]
    )
    const checkContact = useCallback(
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
    useEffect(() => {
        if (infoByInn?.data && formMapRef?.current[0]?.current) {
            formMapRef.current[0].current.setFieldsValue({
                name: infoByInn.data.shortName,
                address: infoByInn.data.address,
            })
        } else if (
            infoByInn?.data === null &&
            formMapRef?.current[0]?.current
        ) {
            formMapRef.current[0].current.setFieldsValue({
                name: "",
                address: "",
            })
        }
        const contactValue =
            formMapRef?.current[0].current?.getFieldValue("contract")
        checkContact(contactValue)
    }, [infoByInn])

    const debouncedSearchInfoByInn = useMemo(() => {
        return debounce(async (inn: string) => {
            try {
                const res = await infoByInnPerformFetch(inn)

                // если с инн уже была регистрация, то просто выводим уведомление, не блокируя шаг формы
                if (res.data?.data.isSupplier) {
                    openNotification(
                        "info",
                        "ИНН",
                        "Контрагент с таким ИНН уже зарегистрирован в системе"
                    )
                }
            } catch (error) {
                openNotification("error", "Ошибка", "" + error)
            }
        }, 1000)
    }, [])

    return (
        <div className="sign-up-form-container">
            <SignUpForm
                // checkLogin={checkLogin}
                // signIn={signIn}
                checkContact={checkContact}
                contactErrorInfo={contactErrorInfo}
                formMapRef={formMapRef}
                // user={userState}
                // searchInfoByInn={infoByInnPerformFetch}
                debouncedSearchInfoByInn={debouncedSearchInfoByInn}
                loading={loadingInfoByInn || loading}
                setLoading={setLoading}
                // infoByInn={infoByInn}
                submitRegistration={submitRegistration}
                setReCapthca={setReCapthca}
                // reCapthca={reCapthca}
                captchaRef={captchaRef}
            />
        </div>
    )
}
