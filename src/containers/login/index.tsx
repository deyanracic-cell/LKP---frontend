/* eslint-disable */

import React, { useCallback, useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { selectUserState, selectMenuFoldState } from 'selectors/layout';
import { HeaderLogin } from 'components/LayoutApp/HeaderApp/Login';
import { authActions, appActions, userActions } from 'redux/actions';
import { ISupplier } from 'types';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from 'redux/store';
import dayjs from 'dayjs';
import { Button, List, Divider } from 'antd';
import './styles.css';

const LoginContainer: React.FC = (props) => {
    const userState = useSelector(selectUserState, shallowEqual);
    const menuFoldState = useSelector(selectMenuFoldState, shallowEqual);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const logoutCallback = useCallback(() => {
        dispatch(authActions.logout({ navigate: navigate }));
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
