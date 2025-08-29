import { useEffect } from 'react';

import { appActions } from 'redux/actions';
import { useAppDispatch } from 'redux/store';

import LayoutContainer from 'containers/layout';

export const AppContainer = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(appActions.initializeApp(null));
    });

    return <LayoutContainer />;
};
