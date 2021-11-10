import React from 'react'
import { IRoute } from 'types/route'

const UndersupplyPage = React.lazy(() => import('pages/undersupply'))
const PenaltyRegistry = React.lazy(() => import('pages/penaltyRegistry'))
const UndersupplyReport = React.lazy(() => import('pages/undersupplyReport'))

enum Services {
   supplierUndersupply = 'undersupply',
   penaltyregistry = 'penaltyregistry',
   undersupplyReport = 'undersupplyReport'
}
export const test: never[] = []


export const authorizedServices = (roles: string[]) : IRoute[] => {
    // var arr: never[] = []
    if (roles.indexOf('supplier-undersupply') > -1) {
        // @ts-ignore
        test[Services.supplierUndersupply] = {
            key: 1,
            exact: true,
            path: '/services/undersupply',
            component: UndersupplyPage,
            title: 'Недопоставки'
        }
        // @ts-ignore
        test[Services.penaltyregistry] = {
            key: 2,
            exact: true,
            path: '/services/undersupply/penaltyregistry',
            component: PenaltyRegistry,
        }
        // @ts-ignore
        test[Services.undersupplyReport] = {
            key: 3,
            exact: true,
            path: '/services/undersupplyReport',
            component: UndersupplyReport,
        }
    }
    // test = arr
    return test
}