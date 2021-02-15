import React from 'react';
import { connect } from 'react-redux'
import {IRootState} from 'redux/reducers/state'
import './styles.css';
import { Dispatch } from 'redux'
import { ILogin } from 'types/auth'
import { authActions } from 'redux/actions'
import LoginForm from 'components/auth/login/loginForm'

type ILoginContainerProps = ReturnType<typeof mapDispatchToProps>

function LoginContainer(props: ILoginContainerProps) {
<<<<<<< HEAD
=======

    //console.exception('container.auth.LoginContainer.props:', props)
    
>>>>>>> 68e34de75205aa9f278a45e20d08b081963e1437
    return (
        <div className="login-form-container">
            <LoginForm handleSubmit={props.signIn} handleError={console.error} />
        </div>
    )
}

const mapStateToProps = (state: IRootState) => ({

})

const mapDispatchToProps = (dispatch: Dispatch) => ({
    signIn: (payload: ILogin) => dispatch(authActions.signIn(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(LoginContainer)