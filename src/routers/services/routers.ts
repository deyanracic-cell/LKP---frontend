import React from 'react'
import { IRoute } from 'types/route'

// const MainServicePage = React.lazy(() => import('pages/mainService'))
const UndersupplyPage = React.lazy(() => import('pages/undersupply'))
const PenaltyRegistry = React.lazy(() => import('pages/penaltyRegistry'))
const UndersupplyReport = React.lazy(() => import('pages/undersupplyReport'))

export const unauthorizedZone = (): IRoute[] => {
    return []
}

export const authorizedZone = (roles: string[], needChkLegitimacy: boolean): IRoute[] => {
    const services: IRoute[] = []

    // routers.push({
    //     key: 0,
    //     exact: true,
    //     path: '/services',
    //     component: MainServicePage,
    // })

    // if (!needChkLegitimacy && roles.indexOf('supplier-undersupply') > -1) {
    if (roles.indexOf('supplier-undersupply') > -1) {
        services.push({
            key: 1,
            exact: true,
            path: '/services/undersupply',
            component: UndersupplyPage,
        })
        services.push({
            key: 2,
            exact: true,
            path: '/services/undersupply/penaltyregistry',
            component: PenaltyRegistry,
        })
        services.push({
            key: 3,
            exact: true,
            path: '/services/undersupplyReport',
            component: UndersupplyReport,
        })
    }

    return services
}
