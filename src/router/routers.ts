import React from 'react'
import { IRoute } from 'types/route'


const LoginPage = React.lazy(() => import('pages/auth/login'))
const HomePage = React.lazy(() => import('pages/home'))
const UndersupplyPage = React.lazy(() => import('pages/undersupply'))

export const unauthorizedZone = () : IRoute[] => {
    return [
        { key: 0, exact: true, path: '/', component: HomePage },
        { key: 1, exact: true, path: '/supplier-tasks', component: HomePage },
        { key: 2, exact: true, path: '/login', component: LoginPage }
    ]
}

export const authorizedZone = (roles: string[]) : IRoute[] => {
    const routers: IRoute[] = [
        { key: 0, exact: true, path: '/supplier-tasks', component: HomePage },
        { key: 1, exact: true, path: '/', component: HomePage }
    ]

    if(roles.indexOf('supplier-undersupply') > -1)
        routers.push({ key: 2, exact: true, path: '/undersupply', component: UndersupplyPage })

    return routers
}                                   