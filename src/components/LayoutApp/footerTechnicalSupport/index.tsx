import React from 'react'
import { ReactComponent as PhoneIcon} from '../../../assets/icons/phone-icon.svg'
import { ReactComponent as TechnicalIcon } from '../../../assets/icons/technical-support-icon.svg'
// import Link from 'antd/es/typography/Link'
import './styles.css'
import { Link } from 'react-router-dom'

export const FooterTechnicalSupport: React.FC = () => {
    return (
        <div className="FooterTechnicalSupport">
            <div className="FooterTechnicalSupport__container">
                <TechnicalIcon className="FooterTechnicalSupport__icon" />
                <div className="FooterTechnicalSupport__info">
                    <p className="FooterTechnicalSupport__title">
                        Техподдержка для поставщиков
                    </p>
                    <a
                        className="FooterTechnicalSupport__link"
                        href="https://t.me/Nevada_LKP_bot"
                        
                    >
                        @Nevada_LKP_bot
                    </a>
                </div>
            </div>
            <div className="FooterTechnicalSupport__container">
                <PhoneIcon className="FooterTechnicalSupport__icon" />
                <div className="FooterTechnicalSupport__info">
                    <p className="FooterTechnicalSupport__title">
                        Горячая линия для поставщика
                    </p>
                    <a
                        className="FooterTechnicalSupport__link"
                        href="tel:+88002502684"
                    >
                        8 (800) 250-26-84
                    </a>
                </div>
            </div>
        </div>
    )
}
