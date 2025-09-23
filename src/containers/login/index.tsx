import React, { useCallback, useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { HeaderLogin } from 'components/LayoutApp/HeaderApp/Login';
import { appActions, authActions, userActions } from 'redux/actions';
import { useAppDispatch } from 'redux/store';
import { selectMenuFoldState, selectUserState } from 'selectors/layout';
import { ISupplier } from 'types';

import './styles.css';

const LoginContainer = () => {
    const userState = useSelector(selectUserState, shallowEqual);
    const menuFoldState = useSelector(selectMenuFoldState, shallowEqual);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const logoutCallback = useCallback(() => {
        dispatch(authActions.logout({ navigate }));
    }, [dispatch, navigate]);

    const [collapsed, setCollapsed] = useState(false);
    const collapsedCallBack = useCallback(() => {
        setCollapsed(!collapsed);
        dispatch(appActions.menuFold(!collapsed));
    }, [collapsed, dispatch]);

    const editSupplierCallBack = useCallback(
        (supplier: ISupplier) => {
            dispatch(userActions.setCurrentSupplier(supplier));
        },
        [dispatch],
    );

    return (
        <HeaderLogin
            user={userState}
            logout={logoutCallback}
            menuFold={menuFoldState}
            editCollapsed={collapsedCallBack}
            editSupplier={editSupplierCallBack}
        />
    );
};

export default LoginContainer;
