import React from 'react'
import { IRoute } from 'types/route'

const LoginPage = React.lazy(() => import('pages/auth/login'))
const MainPage = React.lazy(() => import('pages/main'))
const ConfidentialityPage = React.lazy(() => import('pages/confidentiality'))

export const unauthorizedZone = (): IRoute[] => {
    return [
        { key: 0, exact: true, path: '/', component: MainPage },
        { key: 1, exact: true, path: '/login', component: LoginPage },
        { key: 2, exact: true, path: '/confidentiality', component: ConfidentialityPage }
    ]
}

export const authorizedZone = (roles: string[]): IRoute[] => {
    const routers: IRoute[] = []
    // if(!needChkLegitimacy){
        routers.push({
            key: 0,
            exact: true,
            path: '/',
            component: MainPage,
        })
        routers.push({
            key: 2, exact: true, path: '/confidentiality', component: ConfidentialityPage
        })
    // }

    return routers
}
