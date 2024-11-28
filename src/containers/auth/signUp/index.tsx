import { shallowEqual, useSelector } from "react-redux";
import { selectUserState } from "selectors/layout";
import { useCallback, useEffect, useRef, useState } from "react";
import { SignUpForm } from "components/auth/signUp";
import { ProFormInstance } from "@ant-design/pro-components";
import { registrationApi } from "api/registrartion/api";
import { IRegisterPartnerRequest } from "api/registrartion/types";
import { openNotification } from "modules/common";
import Reaptcha from "reaptcha";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ICheckLogin, ILogin } from "types";
import { authActions } from "redux/actions";
import { IRouter } from "types/route";
import { IRootState } from "redux/reducers/state";
import { lsSaveToken } from "modules/local_storage/token";

export default function SignUpContainer() {
    const userState = useSelector(selectUserState, shallowEqual)
    const [loading, setLoading] = useState(false)
    const [reCapthca, setReCapthca] = useState(false)
    const captchaRef = useRef<Reaptcha>(null)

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
                    'error',
                    'Ошибка',
                    'Подтвердите, что вы не робот!'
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
                const { questionnaire, messages } = response.data
                const description = messages.join('. ')
                openNotification(
                    'success',
                    'Выполнено',
                    // "Запрос на регистрацию отправлен, о результатах сообщим на email! Вы можете авторизоваться и заполнить анкету поставщика"
                    description
                )
                // авторизовываем сразу пользователя
                await lsSaveToken({ data: response.tokens})
                dispatch(authActions.setAuthInfo({
                    ...response.tokens,
                    tokenIsRefresh: false,
                }))

                // переходим на страницу анкеты - реализовали по запросу пользователя после авторизации по запросу me
                // if (questionnaire) {
                //     navigate(`/questionnaire`, { replace: true })
                // } else {
                //     navigate('/', { replace: true })
                // }
                return Promise.resolve(true)
            } finally {
                setLoading(false)
            }
        },
        [navigate, reCapthca, registerPartnerFetch]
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
                name: '',
                address: '',
            })
        }
    }, [infoByInn])

    return (
        <div className="sign-up-form-container">
            <SignUpForm
                // checkLogin={checkLogin}
                // signIn={signIn}
                formMapRef={formMapRef}
                user={userState}
                searchInfoByInn={infoByInnPerformFetch}
                loading={loadingInfoByInn || loading}
                setLoading={setLoading}
                infoByInn={infoByInn}
                submitRegistration={submitRegistration}
                setReCapthca={setReCapthca}
                reCapthca={reCapthca}
                captchaRef={captchaRef}
            />
        </div>
    )
}