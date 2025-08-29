/* eslint-disable */

import { shallowEqual, useSelector } from 'react-redux';
import { selectUserState } from 'selectors/layout';
import { ILogin, ICheckLogin } from 'types/auth';
import { authActions } from 'redux/actions';
import { CheckLoginForm } from 'components/auth/checkLogin/checkLoginForm';
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from 'redux/store';

export default function LoginContainer() {
    const userState = useSelector(selectUserState, shallowEqual);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const checkLogin = useCallback(
        (payload: ICheckLogin) => {
            dispatch(
                authActions.checkLogin({
                    login: payload.login,
                    navigate: navigate,
                } as ICheckLogin),
            );
        },
        [dispatch, navigate],
    );
    const signIn = useCallback(
        (payload: ILogin) => {
            dispatch(
                authActions.signIn({
                    login: payload.login,
                    password: payload.password,
                    navigate: navigate,
                } as ILogin),
            );
        },
        [dispatch, navigate],
    );
    return (
        <div className="login-form-container">
            <CheckLoginForm
                checkLogin={checkLogin}
                signIn={signIn}
                user={userState}
                handleError={console.error}
            />
        </div>
    );
}
