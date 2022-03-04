import React from 'react'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { appActions } from 'redux/actions'
import LayoutContainer from 'containers/layout'

export const AppContainer: React.FC = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(appActions.initializeApp(null))
    })

    return <LayoutContainer />
}
