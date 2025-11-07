import { FC } from 'react';

import instruction from 'assets/docs/instruction-for-logging-in-to-chatbot.docx';
import { ReactComponent as TechnicalIcon } from 'icons/technical-support.svg';

import './styles.css';

interface IFooterTechnicalSupportProps {
    menuFold: boolean;
}

const FooterTechnicalSupport: FC<IFooterTechnicalSupportProps> = ({ menuFold }) => {
    return (
        <div
            className={`FooterTechnicalSupport ${menuFold ? 'FooterTechnicalSupport_menuFold' : ''}`}
        >
            <div className="FooterTechnicalSupport_wrapper">
                <a
                    className="FooterTechnicalSupport__link"
                    href="https://t.me/nevada_lkp_bot"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <div className="FooterTechnicalSupport__iconContainer">
                        <TechnicalIcon className="FooterTechnicalSupport__icon" />
                    </div>
                    {!menuFold && (
                        <div className="FooterTechnicalSupport__info">
                            <p className="FooterTechnicalSupport__title">
                                Техподдержка для поставщиков
                            </p>
                            <p className="FooterTechnicalSupport__text">@Nevada_LKP_bot</p>
                        </div>
                    )}
                </a>
                {!menuFold && (
                    <a href={instruction} download className="FooterTechnicalSupport__instruction">
                        Если не работает веб-версия Telegram, используйте мобильную версию
                        приложения
                    </a>
                )}
            </div>
        </div>
    );
};

export default FooterTechnicalSupport;
