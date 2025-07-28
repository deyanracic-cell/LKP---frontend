import { useEffect, useState } from "react"
import { Layout, Result, Spin } from "antd"
import { shallowEqual, useSelector } from "react-redux"
import { selectUserState } from "selectors/layout"
import LoginContainer from "containers/auth/login"
import PhoneContainer from "containers/auth/phone"
import { authApi } from "api/auth/api"
import "./styles.css"

const { Content } = Layout

const LoginPage = () => {
    const userState = useSelector(selectUserState, shallowEqual)
    const [isShowLoginForm, setIsShowLoginForm] = useState(false)

    const { data, isLoading } = authApi.endpoints.check1CService.useQuery()

    useEffect(() => {
        if (data) {
            const hasError = Object.values(data).includes("error")
            setIsShowLoginForm(!hasError)
        }
    }, [data])

    return (
        <Spin spinning={isLoading}>
            {isShowLoginForm ? (
                <>
                    {userState && userState.unauth.showPhone === true ? (
                        <PhoneContainer />
                    ) : (
                        <LoginContainer />
                    )}
                </>
            ) : (
                <Layout>
                    <Content className="Login__error_wrapper">
                        <Result
                            status="500"
                            title="Извините, сервис 1С недоступен"
                            subTitle="Попробуйте позднее. Либо обратитесь в тех. поддержку"
                        />
                    </Content>
                </Layout>
            )}
        </Spin>
    )
}

export default LoginPage
