import { Suspense, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
    createBrowserRouter,
    matchPath,
    RouterProvider,
    useLocation,
    useNavigate,
} from 'react-router-dom';

import { authorizedServicesIroute, unauthorizedServicesIroute } from 'base/router';
import Fallback from 'components/common/fallback';
import NotFound from 'components/common/notFound/notFound';
import { appActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { authorizedZone, unauthorizedZone } from 'routers/main/routers';
import { selectUserState } from 'selectors/layout';
import { IRoute } from 'types/route';

import LayoutContainer from 'containers/layout';

const EMPTY_ROLES: string[] = [];

const selectRoutingState = (state: IRootState) => ({
    accessToken: state.auth.accessToken,
    appInitialized: state.app.Initialized,
});

const buildAvailableRoutes = (
    appInitialized: boolean,
    accessToken: string | null,
    userType: string | undefined,
    userRoles: string[],
): IRoute[] => {
    if (!appInitialized) {
        return [];
    }

    const authorizedRoutes = authorizedZone(userType, userRoles);
    const authorizedServices = authorizedServicesIroute(userRoles);
    const unauthorizedRoutes = unauthorizedZone();
    const unauthorizedServices = unauthorizedServicesIroute();

    return accessToken
        ? [...authorizedRoutes, ...authorizedServices]
        : [...unauthorizedRoutes, ...unauthorizedServices];
};

const AppRouter = () => {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    const { accessToken, appInitialized } = useSelector(selectRoutingState);
    const userState = useSelector(selectUserState);
    const userRoles = userState?.roles ?? EMPTY_ROLES;
    const userType = userState?.type;

    const availableRoutes = useMemo(
        () => buildAvailableRoutes(appInitialized, accessToken, userType, userRoles),
        [accessToken, appInitialized, userRoles, userType],
    );
    useEffect(() => {
        if (accessToken && pathname === '/login') {
            navigate('/', { replace: true });
        }
    }, [accessToken, navigate, pathname]);

    if (!appInitialized) {
        return <Fallback />;
    }

    const matchedRoute = availableRoutes.find((route) =>
        matchPath(
            {
                path: route.path,
                end: route.exact,
            },
            pathname,
        ),
    );

    if (!matchedRoute) {
        return <NotFound />;
    }

    const { Component } = matchedRoute;
    return <Component />;
};

const AppContainer = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(appActions.initializeApp(null));
    }, [dispatch]);

    const router = useMemo(
        () =>
            createBrowserRouter([
                {
                    path: '/',
                    element: <LayoutContainer />,
                    children: [
                        {
                            index: true,
                            element: <AppRouter />,
                        },
                        {
                            path: '*',
                            element: <AppRouter />,
                        },
                    ],
                },
            ]),
        [],
    );

    return (
        <Suspense fallback={<Fallback />}>
            <RouterProvider router={router} />
        </Suspense>
    );
};

export default AppContainer;
