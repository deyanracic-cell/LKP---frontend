import React from "react"
import { shallowEqual, useSelector} from "react-redux"
import { menuSelector } from "selectors/layout"
import { ServicesMenu } from "components/services/menu"


export default function MenuContainer() {
    const menuState = useSelector(menuSelector, shallowEqual)
    return (
        <ServicesMenu { ...menuState }/>                        
    )
}
