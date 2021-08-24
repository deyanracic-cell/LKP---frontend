import React from 'react'
import { IRoute } from 'types/route'

// const MainServicePage = React.lazy(() => import('pages/mainService'))
const UndersupplyPage = React.lazy(() => import('pages/undersupply'))
const PenaltyRegistry = React.lazy(() => import('pages/penaltyRegistry'))
const UndersupplyReport = React.lazy(() => import('pages/undersupplyReport'))

export const unauthorizedZone = (): IRoute[] => {
    return []
}

export const authorizedZone = (roles: string[]): IRoute[] => {
    const routers: IRoute[] = []

    // routers.push({
    //     key: 0,
    //     exact: true,
    //     path: '/services',
    //     component: MainServicePage,
    // })

    if (roles.indexOf('supplier-undersupply') > -1) {
        routers.push({
            key: 1,
            exact: true,
            path: '/services/undersupply',
            component: UndersupplyPage,
        })
        routers.push({
            key: 2,
            exact: true,
            path: '/services/undersupply/penaltyregistry',
            component: PenaltyRegistry,
        })
        routers.push({
            key: 3,
            exact: true,
            path: '/services/undersupplyReport',
            component: UndersupplyReport,
        })
    }

    return routers
}
