/* eslint-disable */

import React from "react"
import { ReactComponent as PhoneIcon } from "icons/phone-icon.svg"
import { ReactComponent as TechnicalIcon } from "icons/technical-support-icon.svg"
// import Link from 'antd/es/typography/Link'
import "./styles.css"
import { Link } from "react-router-dom"

interface FooterTechnicalSupportProps {
    menuFold: boolean
}
export const FooterTechnicalSupport: React.FC<FooterTechnicalSupportProps> = (
    props: FooterTechnicalSupportProps
) => {
    return (
        <div
            className={`FooterTechnicalSupport ${props.menuFold ? "FooterTechnicalSupport_menuFold" : ""}`}
        >
            <a className="FooterTechnicalSupport__link" href="tel:+88002502684">
                <TechnicalIcon className="FooterTechnicalSupport__icon" />
                {!props.menuFold ? (
                    <div className="FooterTechnicalSupport__info">
                        <p className="FooterTechnicalSupport__title">
                            Техподдержка для поставщиков
                        </p>
                        <p className="FooterTechnicalSupport__text">
                            @Nevada_LKP_bot
                        </p>
                    </div>
                ) : (
                    <></>
                )}
            </a>
            <a className="FooterTechnicalSupport__link" href="tel:+88002502684">
                <PhoneIcon className="FooterTechnicalSupport__icon" />
                {!props.menuFold ? (
                    <div className="FooterTechnicalSupport__info">
                        <p className="FooterTechnicalSupport__title">
                            Горячая линия для поставщика
                        </p>
                        <p className="FooterTechnicalSupport__text">
                            8 (800) 250-26-84
                        </p>
                    </div>
                ) : (
                    <></>
                )}
            </a>
        </div>
    )
}
