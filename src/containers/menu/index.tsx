import React from "react"
import {connect, shallowEqual, useSelector} from "react-redux"
import { selectMenu } from "selectors/layout"
import { MainMenu } from "components/LayoutApp/MainMenu"
import './styles.css'

function MenuContainer() {
    const menuState = useSelector(selectMenu, shallowEqual)

    return (
        <MainMenu selectedKeys={ menuState.selectedKeys }/>                        
    )
}

export default connect()(MenuContainer)