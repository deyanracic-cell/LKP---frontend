import { useDispatch } from 'react-redux'
import React, { useEffect } from 'react'
import {appActions, authActions} from 'redux/actions'
import LayoutContainer from 'containers/layout'
import './styles.css'

let handleUpdateToken: any

export default function AppContainer() {

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(appActions.initializeApp(null))
    }, [])

    clearInterval(handleUpdateToken);
    handleUpdateToken = setInterval(function() {
        dispatch(authActions.updateTokenFromLS())
    }, 10000)

    return (
            <LayoutContainer />
        )
}