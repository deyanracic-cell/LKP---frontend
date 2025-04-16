import { Layout } from "antd"
import { NavLink } from "react-router-dom"
import "./styles.css"
import dayjs from "dayjs"

const { Footer } = Layout

const FooterApp: React.FC = () => {
    const currentYear = dayjs().year()
    return (
        <Footer className="FooterApp">
            <div className="FooterApp__container">
                <div className="FooterApp__content">
                    <p className="FooterApp__title">
                        ООО «ДВ НЕВАДА», {currentYear}
                    </p>
                    <ul className="FooterApp__list">
                        <li className="FooterApp__item">
                            <NavLink
                                className="FooterApp__link"
                                to="/confidentiality"
                            >
                                Соглашение о конфиденциальности
                            </NavLink>
                        </li>
                        <li className="FooterApp__item">
                            <NavLink
                                className="FooterApp__link"
                                title="Коммерческая тайна"
                                to="/commercialSecret"
                            >
                                Коммерческая тайна
                            </NavLink>
                        </li>
                        <li className="FooterApp__item">
                            <NavLink
                                className="FooterApp__link"
                                to="/documentsSupplier"
                            >
                                Документы для контрагента
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </Footer>
    )
}

export default FooterApp
