import React from "react"
import { useEffect } from "react"
import { appActions } from "redux/actions"
import LayoutContainer from "containers/layout"
import { useAppDispatch } from "redux/store"

export const AppContainer: React.FC = () => {
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(appActions.initializeApp(null))
    })

    return <LayoutContainer />
}
