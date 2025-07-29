/* eslint-disable */

import React from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { selectUserState } from 'selectors/layout';
import LoginContainer from 'containers/auth/login';
import PhoneContainer from 'containers/auth/phone';

export default function LoginPage() {
    const userState = useSelector(selectUserState, shallowEqual);
    return (
        <div>
            {userState && userState.unauth.showPhone === true ? (
                <PhoneContainer />
            ) : (
                <LoginContainer />
            )}
        </div>
    );
}
