import { useDispatch } from 'react-redux'
import React, { useEffect } from 'react'
import {appActions} from 'redux/actions'
import LayoutContainer from 'containers/layout'
import './styles.css'


export default function AppContainer() {
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(appActions.initializeApp(null))
    })

    return (
            <LayoutContainer />
        )
}