import React from "react"
import { ReactComponent as PhoneIcon } from "icons/phone.svg"
import { ReactComponent as TechnicalIcon } from "icons/technical-support.svg"
import "./styles.css"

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
            <div>
                <a
                    className="FooterTechnicalSupport__link"
                    href="https://lkp.samberi.com/lkp/ru_RU/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <div style={{ width: "26px", height: "26px" }} />
                    {!props.menuFold ? (
                        <div className="FooterTechnicalSupport__info">
                            <p className="FooterTechnicalSupport__text">
                                1С ЛКП
                            </p>
                        </div>
                    ) : null}
                </a>
                <a
                    className="FooterTechnicalSupport__link"
                    href="https://suppliers.samberi.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <div style={{ width: "26px", height: "26px" }} />
                    {!props.menuFold ? (
                        <div className="FooterTechnicalSupport__info">
                            <p className="FooterTechnicalSupport__text">
                                Старый портал ЛКП
                            </p>
                        </div>
                    ) : null}
                </a>
            </div>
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
                ) : null}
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
                ) : null}
            </a>
        </div>
    )
}
