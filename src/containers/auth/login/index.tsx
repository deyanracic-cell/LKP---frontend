import React from 'react';
import { connect } from 'react-redux'
import { shallowEqual, useSelector } from 'react-redux'
import { selectUserState } from 'selectors/layout'
import {IRootState} from 'redux/reducers/state'
import './styles.css';
import { Dispatch } from 'redux'
import { ILogin, ICheckLogin } from 'types/auth'
import { authActions } from 'redux/actions'
import LoginForm from 'components/auth/login/loginForm'
import CheckLoginForm from 'components/auth/checkLogin/checkLoginForm'

type ILoginContainerProps = ReturnType<typeof mapDispatchToProps>

function LoginContainer(props: ILoginContainerProps) {
    const userState = useSelector(selectUserState, shallowEqual)
    return (
        <div className="login-form-container">
            <CheckLoginForm checkLogin={props.checkLogin} signIn={props.signIn} 
            user={userState} handleError={console.error} />
        </div>
    )
}

const mapStateToProps = (state: IRootState) => ({
    userState: state.user
})

const mapDispatchToProps = (dispatch: Dispatch) => ({
    checkLogin: (payload: ICheckLogin) => dispatch(authActions.checkLogin(payload)),
    signIn: (payload: ILogin) => dispatch(authActions.signIn(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(LoginContainer)