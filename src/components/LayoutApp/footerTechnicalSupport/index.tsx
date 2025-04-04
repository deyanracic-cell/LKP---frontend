import React from "react"
import { ReactComponent as TechnicalIcon } from "icons/technical-support.svg"
import "./styles.css"

interface FooterTechnicalSupportProps {
    menuFold: boolean
}
export const FooterTechnicalSupport: React.FC<FooterTechnicalSupportProps> = (
    props
) => {
    return (
        <div
            className={`FooterTechnicalSupport ${props.menuFold ? "FooterTechnicalSupport_menuFold" : ""}`}
        >
            <a className="FooterTechnicalSupport__link" href="tel:+88002502684">
                <div className="FooterTechnicalSupport__iconContainer">
                    <TechnicalIcon className="FooterTechnicalSupport__icon" />
                </div>
                {!props.menuFold ? (
                    <div className="FooterTechnicalSupport__info">
                        <p className="FooterTechnicalSupport__title">
                            Техподдержка для поставщиков
                        </p>
                        <p className="FooterTechnicalSupport__text">
                            @Nevada_LKP_bot
                        </p>
                    </div>
                ) : null}
            </a>
        </div>
    )
}
