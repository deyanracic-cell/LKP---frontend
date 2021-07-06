import React from 'react'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { appActions } from 'redux/actions'
import LayoutContainer from 'containers/layout'

export default function AppContainer() {
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(appActions.initializeApp(null))
    })

    return <LayoutContainer />
}
