/* eslint-disable */

import "./styles.css"

interface MainMessagesComponentProps {
    color: string
}

export const MainMessagesComponent = () => {
    return (
        <section className="MainMessagesComponent">
            <article
                className="MainMessagesComponent__promo"
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <p
                    className="MainMessagesComponent__text"
                    style={{ textAlign: "center" }}
                >
                    Сервис подачи заявок на промо в разработке
                </p>
            </article>
            {/* // ВРЕМЕННО СКРЫЛИ
            <article className="MainMessagesComponent__promo">
                <h3 className="MainMessagesComponent__title">Промо</h3>
                <p className="MainMessagesComponent__text">
                    <span className="MainMessagesComponent__text_bold">
                        260
                    </span>{" "}
                    вино
                </p>
                <p className="MainMessagesComponent__text">
                    <span className="MainMessagesComponent__text_bold">
                        255
                    </span>{" "}
                    напитки алкогольные
                </p>
                <button className="MainMessagesComponent__btn">
                    Доступны дополнительные промо места
                </button>
            </article> */}
            {/* // ВРЕМЕННО СКРЫЛИ
            <article className="MainMessagesComponent__promo MainMessagesComponent__promo_main">
                <h3 className="MainMessagesComponent__title">Важное</h3>
                <p className="MainMessagesComponent__text MainMessagesComponent__text_main">
                    Вы не подтвердили, что ознакомились с
                    <span className="MainMessagesComponent__text_underline">
                        {" "}
                        Ассортиментной политикой
                    </span>
                </p>
                <button className="MainMessagesComponent__btn">
                    Подтвердить согласие
                </button>
            </article> */}
        </section>
    )
}
