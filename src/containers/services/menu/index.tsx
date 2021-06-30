import React, { useCallback, useState } from 'react'
import { shallowEqual, useSelector, useDispatch } from 'react-redux'
import { appActions } from 'redux/actions'
import { menuSelector } from 'selectors/layout'
import { ServicesMenu } from 'components/services/menu'

export const MenuContainer: React.FC = () => {
    const menuState = useSelector(menuSelector, shallowEqual)
    const dispatch = useDispatch()
    const [collapsed, setCollapsed] = useState(false)

    const collapsedCallBack = useCallback(() => {
        setCollapsed(!collapsed)
        dispatch(appActions.menuFold(!collapsed))
    }, [collapsed, dispatch])
    return <ServicesMenu {...menuState}  editCollapsed={collapsedCallBack}/>
}
