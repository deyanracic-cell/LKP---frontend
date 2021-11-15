import React from 'react'
import { IRoute } from 'types/route'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply.svg'
import { ReactComponent as UndersupplyIconMini } from 'icons/undersupply_mini.svg'

const UndersupplyPage = React.lazy(() => import('pages/undersupply'))
const PenaltyRegistry = React.lazy(() => import('pages/penaltyRegistry'))
const UndersupplyReport = React.lazy(() => import('pages/undersupplyReport'))
const SheduleDelivery = React.lazy(() => import('pages/sheduleDelivery'))

export enum Services {
   supplierUndersupply = 'undersupply',
   penaltyregistry = 'penaltyregistry',
   undersupplyReport = 'undersupplyReport',
   sheduleDelivery = 'sheduleDelivery'
}
export const test: never[] = []


export const authorizedServices = (roles: string[])  => {
    var arr= new Map();
    if (roles.indexOf('supplier-undersupply') > -1) {
        arr.set(Services.supplierUndersupply,{
            exact: true,
            path: '/services/undersupply',
            component: UndersupplyPage,
            title: 'Недопоставки',
            icon: UndersupplyIcon,
            icon_mini: UndersupplyIconMini
        });
        arr.set(Services.penaltyregistry,{
            exact: true,
            path: '/services/undersupply/penaltyregistry',
            component: PenaltyRegistry,
            title: 'Реестр штрафов'
        });
        arr.set(Services.undersupplyReport,{
            exact: true,
            path: '/services/undersupplyReport',
            component: UndersupplyReport,
            icon: UndersupplyIcon,
            title: 'Уровень сервиса'
        });
        arr.set(Services.sheduleDelivery,{
            exact: true,
            path: '/services/sheduleDelivery',
            component: SheduleDelivery,
            title: 'График доставки',
            icon: UndersupplyIcon,
            icon_mini: UndersupplyIconMini
        });
    }
    return arr
}

export const authorizedServicesIroute = (roles: string[]): IRoute[]  => {    
    const services: IRoute[] = []
    var arr = authorizedServices(roles)
    let i = 0
    arr.forEach(function(value,key) {     
        i++   
        services.push({
            key: i,
            exact: value.exact,
            path: value.path,
            component: value.component,
        })
      });
    return services
}