/* eslint-disable */

// import LoginPage from 'pages/auth/login'
// import ConfidentialityPage from 'pages/confidentiality'
// import MainPage from 'pages/main'
import React from "react"
import { IRoute } from "types/route"

const LoginPage = React.lazy(() => import("pages/auth/login"))
const SignUpPage = React.lazy(() => import("pages/auth/signUp"))
const FormSupplierPage = React.lazy(() => import("pages/formSupplier"))

const MainPage = React.lazy(() => import("pages/main"))
const ConfidentialityPage = React.lazy(() => import("pages/confidentiality"))
const CommercialSecretyPage = React.lazy(() => import("pages/commercialSecret"))
const DocumentsSupplierPage = React.lazy(
    () => import("pages/documentsSupplier")
)

export const unauthorizedZone = (): IRoute[] => {
    return [
        { key: 0, exact: true, path: "/", Component: MainPage },
        { key: 1, exact: true, path: "/login", Component: LoginPage },
        { key: 5, exact: true, path: "/signUp", Component: SignUpPage },

        {
            key: 2,
            exact: true,
            path: "/confidentiality",
            Component: ConfidentialityPage,
        },
        {
            key: 3,
            exact: true,
            path: "/commercialSecret",
            Component: CommercialSecretyPage,
        },
        // {
        //     key: 4,
        //     exact: true,
        //     path: "/documentsSupplier",
        //     Component: DocumentsSupplierPage,
        // },
    ]
}

export const authorizedZone = (roles: string[]): IRoute[] => {
    const routers: IRoute[] = []
    routers.push(
        {
            key: 0,
            exact: true,
            path: "/",
            Component: MainPage,
        },
        {
            key: 2,
            exact: true,
            path: "/confidentiality",
            Component: ConfidentialityPage,
        },
        {
            key: 3,
            exact: true,
            path: "/commercialSecret",
            Component: CommercialSecretyPage,
        },
        {
            key: 4,
            exact: true,
            path: "/documentsSupplier",
            Component: DocumentsSupplierPage,
        },
        {
            key: 6,
            exact: true,
            path: "/questionnaire",
            Component: FormSupplierPage,
        }
    )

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
