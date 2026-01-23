import { useCallback, useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { HeaderLogin } from 'components/LayoutApp/HeaderApp/Login';
import { appActions, authActions, outsourcingActions, userActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { selectMenuFoldState, selectUserState } from 'selectors/layout';
import { ISupplier } from 'types';

import './styles.css';

const LoginContainer = () => {
    const userState = useSelector(selectUserState, shallowEqual);
    const menuFoldState = useSelector(selectMenuFoldState, shallowEqual);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const viewAppointmentCompletion = useSelector(
        (state: IRootState) => state.outsourcing.viewAppointmentCompletion,
    );

    const logoutCallback = useCallback(() => {
        if (viewAppointmentCompletion) {
            dispatch(outsourcingActions.setAppointmentCompletionPendingAction({ type: 'logout' }));
            return;
        }

        dispatch(authActions.logout({ navigate, reason: 'manual' }));
    }, [dispatch, navigate, viewAppointmentCompletion]);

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
