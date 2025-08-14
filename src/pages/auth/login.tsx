import { shallowEqual, useSelector } from "react-redux"
import { selectUserState } from "selectors/layout"
import LoginContainer from "containers/auth/login"
import PhoneContainer from "containers/auth/phone"
import ServiceAvailability from "../../components/serviceAvailability/serviceAvailability"

const LoginPage = () => {
    const userState = useSelector(selectUserState, shallowEqual)

    return userState?.isAvailable1C ? (
        <>
            {userState && userState.unauth.showPhone === true ? (
                <PhoneContainer />
            ) : (
                <LoginContainer />
            )}
        </>
    ) : (
        <ServiceAvailability title="Извините, сервис 1С недоступен" />
    )
}

export default LoginPage
