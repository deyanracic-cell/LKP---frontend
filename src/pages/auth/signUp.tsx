import { Spin } from "antd"
import { SignUpContainer } from "containers/auth/signUp"
import ServiceAvailability from "components/serviceAvailability/serviceAvailability"
import { authApi } from "api/auth/api"

const SignUpPage = () => {
    const { data, isFetching, isSuccess, isError } =
        authApi.endpoints.checkBitrixPortal.useQuery()
    const isBitrixAvailable = isSuccess && data?.resultCode === 0

    if (isFetching) {
        return <Spin spinning style={{ width: "100%" }} />
    }

    if (isError || !isBitrixAvailable) {
        return (
            <ServiceAvailability title="Извините, сервис Битрикс недоступен" />
        )
    }

    return <SignUpContainer />
}

export default SignUpPage
