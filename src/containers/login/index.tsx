import React, { useCallback } from "react"
import { shallowEqual, useDispatch, useSelector} from "react-redux"
import { selectUserState } from "selectors/layout"
import { HeaderLogin } from "components/LayoutApp/HeaderApp/Login"
import { authActions } from "redux/actions"


const LoginContainer: React.FC = (props) => {
    const userState = useSelector(selectUserState, shallowEqual)
    const dispatch = useDispatch()
    
    const logoutCallback = useCallback(() => {
        dispatch(authActions.logout()) 
    }, [dispatch])

    return (
        <HeaderLogin user={userState} logout = {logoutCallback} />                        
    )
}

export default LoginContainer