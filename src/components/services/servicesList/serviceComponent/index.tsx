/* eslint-disable */

import { NavLink } from "react-router-dom"
import React from "react"
import "./styles.css"
import { ReactComponent as BtnLinkArrowIcon } from "../../../../icons/btn-link-arrow-icon.svg"
import { ReactComponent as BtnLinkArrowOrangeIcon } from "../../../../icons/arrow-link-orange-icon.svg"

interface ServiceComponentProps {
    title: string
    path: string
    headerText: string
    headerTextRes: string | number
    mainTextOne: string
    mainTextOneRes: string | number
    mainTextTwo: string
    mainTextTwoRes: string | number
}

export const ServiceComponent: React.FC<ServiceComponentProps> = (props) => {
    return (
        <article className="ServiceComponent">
            <h3 className="ServiceComponent__title">{props.title}</h3>
            <NavLink className="ServiceComponent__link" to={props.path}>
                <BtnLinkArrowIcon className="ServiceComponent__icon-link" />
            </NavLink>
            <div className="ServiceComponent__header">
                <p className="ServiceComponent__header-text-res">
                    {props.headerTextRes}
                </p>
                <p className="ServiceComponent__header-text">
                    {props.headerText}
                </p>
            </div>
            <div className="ServiceComponent__divider" />
            <div className="ServiceComponent__main-top">
                <p className="ServiceComponent__text-one">
                    {props.mainTextOne}
                </p>
                <p className="ServiceComponent__text-one-res">
                    {props.mainTextOneRes}
                </p>
            </div>
            <div className="ServiceComponent__main-bottom">
                <p className="ServiceComponent__text-two">
                    {props.mainTextTwo}
                </p>
                <p className="ServiceComponent__text-two-res">
                    {props.mainTextTwoRes}
                </p>
            </div>
            <div className="ServiceComponent__footer">
                <NavLink
                    className="ServiceComponent__footer-btn"
                    to={props.path}
                >
                    Смотреть подробнее
                </NavLink>
                <BtnLinkArrowOrangeIcon />
            </div>
        </article>
    )
}
