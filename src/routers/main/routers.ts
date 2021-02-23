import React from 'react'
import { IRoute } from 'types/route'


const LoginPage = React.lazy(() => import('pages/auth/login'))
const MainPage = React.lazy(() => import('pages/main'))
const ServicesPage = React.lazy(() => import('pages/services'))

export const unauthorizedZone = () : IRoute[] => {
    return [
        { key: 0, exact: true, path: '/', component: MainPage },
        { key: 1, exact: true, path: '/login', component: LoginPage }
    ]
}

export const authorizedZone = (roles: string[]) : IRoute[] => {
    const routers: IRoute[] = [
        { key: 0, exact: true, path: '/', component: MainPage },
        { key: 1, exact: false, path: '/services', component: ServicesPage }
    ]

    return routers
}                                   