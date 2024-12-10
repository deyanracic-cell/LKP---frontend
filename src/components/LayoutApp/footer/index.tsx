import { Layout } from 'antd'
import { NavLink } from 'react-router-dom'
import { BACKGROUND_SECOND_COLOR } from 'const/constants'
import './styles.css'

const { Footer } = Layout

const FooterApp: React.FC = () => {
    return (
        <Footer className="FooterApp">
            <div
                style={{ backgroundColor: BACKGROUND_SECOND_COLOR }}
                className="FooterApp__container"
            >
                <div className="FooterApp__content">
                    <p className="FooterApp__title">ООО «ДВ НЕВАДА», 2024</p>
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
                                to={'/commercialSecret'}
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
