import React from "react"
import { shallowEqual, useSelector} from "react-redux"
import { menuSelector } from "selectors/layout"
import { MainMenu } from "components/LayoutApp/MainMenu"
import './styles.css'


export default function MenuContainer() {
    const menuState = useSelector(menuSelector, shallowEqual)
    return (
        <MainMenu selectedKeys={ menuState.selectedKeys }/>                        
    )
}