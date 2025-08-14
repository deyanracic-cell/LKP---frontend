/* eslint-disable */

import { useState } from "react"
import { Spin } from "antd"
import { SignUpContainer } from "containers/auth/signUp"
import ServiceAvailability from "components/serviceAvailability/serviceAvailability"
import { authApi } from "api/auth/api"

const SignUpPage = () => {
    // TODO удалить  flag и сделать показ сообщения о недоступности сервиса в зависимости от ответа checkBitrixPortal
    const [flag, setFlag] = useState<boolean>(true)
    const { data, isLoading } = authApi.endpoints.checkBitrixPortal.useQuery()

    return (
        <Spin spinning={isLoading}>
            {flag ? (
                <SignUpContainer />
            ) : (
                <ServiceAvailability title="Извините, сервис Битрикс недоступен" />
            )}
        </Spin>
    )
}

export default SignUpPage
