import React from 'react'
import { IRoute } from 'types/route'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply_mini.svg'

const UndersupplyPage = React.lazy(() => import('pages/undersupply'))
const PenaltyRegistry = React.lazy(() => import('pages/penaltyRegistry'))
const UndersupplyReport = React.lazy(() => import('pages/undersupplyReport'))

export enum Services {
   supplierUndersupply = 'undersupply',
   penaltyregistry = 'penaltyregistry',
   undersupplyReport = 'undersupplyReport'
}
export const test: never[] = []


export const authorizedServices = (roles: string[])  => {
    var arr= new Map();
    if (roles.indexOf('supplier-undersupply') > -1) {
        arr.set(Services.supplierUndersupply,{
            key: 1,
            exact: true,
            path: '/services/undersupply',
            component: UndersupplyPage,
            title: 'Недопоставки',
            icon: UndersupplyIcon
        });
        arr.set(Services.penaltyregistry,{
            key: 2,
            exact: true,
            path: '/services/undersupply/penaltyregistry',
            component: PenaltyRegistry,
            title: 'Реестр штрафов'
        });
        arr.set(Services.undersupplyReport,{
            key: 3,
            exact: true,
            path: '/services/undersupplyReport',
            component: UndersupplyReport,
            title: 'Уровень сервиса'
        });
    }
    return arr
}

export const authorizedServicesIroute = (roles: string[]): IRoute[]  => {    
    const services: IRoute[] = []
    var arr = authorizedServices(roles)
    arr.forEach(function(value,key) {        
        services.push({
            key: value.key,
            exact: value.exact,
            path: value.path,
            component: value.component,
        })
      });
    return services
}