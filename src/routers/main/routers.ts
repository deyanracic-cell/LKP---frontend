import React from 'react'
import { IRoute } from 'types/route'

const LoginPage = React.lazy(() => import('pages/auth/login'))
const MainPage = React.lazy(() => import('pages/main'))

export const unauthorizedZone = (): IRoute[] => {
    return [
        { key: 0, exact: true, path: '/', component: MainPage },
        { key: 1, exact: true, path: '/login', component: LoginPage },
    ]
}

export const authorizedZone = (roles: string[], needChkLegitimacy: boolean): IRoute[] => {
    const routers: IRoute[] = []
    // if(!needChkLegitimacy){
        routers.push({
            key: 0,
            exact: true,
            path: '/',
            component: MainPage,
        })
    // }

    return routers
}
