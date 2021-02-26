import React from 'react'
import { IRoute } from 'types/route'

const MainServicePage = React.lazy(() => import('pages/mainService'))
const UndersupplyPage = React.lazy(() => import('pages/undersupply'))

export const unauthorizedZone = (): IRoute[] => {
    return []
}

export const authorizedZone = (roles: string[]): IRoute[] => {
    const routers: IRoute[] = []

    routers.push({
        key: 20,
        exact: true,
        path: '/services',
        component: MainServicePage,
    })

    if (roles.indexOf('supplier-undersupply') > -1)
        routers.push({
            key: 23,
            exact: true,
            path: '/services/undersupply',
            component: UndersupplyPage,
        })

    return routers
}
