// import LoginPage from 'pages/auth/login'
// import ConfidentialityPage from 'pages/confidentiality'
// import MainPage from 'pages/main'
import React from 'react'
import { IRoute } from 'types/route'

const LoginPage = React.lazy(() => import('pages/auth/login'))
const MainPage = React.lazy(() => import('pages/main'))
const ConfidentialityPage = React.lazy(() => import('pages/confidentiality'))

export const unauthorizedZone = (): IRoute[] => {
    return [
        { key: 0, exact: true, path: '/', Component: MainPage },
        { key: 1, exact: true, path: '/login', Component: LoginPage },
        { key: 2, exact: true, path: '/confidentiality', Component: ConfidentialityPage }
    ]
}

export const authorizedZone = (roles: string[]): IRoute[] => {
    const routers: IRoute[] = []
    // if(!needChkLegitimacy){
        routers.push({
            key: 0,
            exact: true,
            path: '/',
            Component: MainPage,
        })
        routers.push({
            key: 2, exact: true, path: '/confidentiality', Component: ConfidentialityPage
        })
    // }

    return routers
}

export const unauthorizedZoneIroute = (): IRoute[] => {
    const services: IRoute[] = []
    var arr = unauthorizedZone()
    let i = 0
    arr.forEach(function (value, key) {
        i++
        services.push({
            key: i,
            exact: value.exact,
            path: value.path,
            Component: value.Component,
        })
    })
    return services
}