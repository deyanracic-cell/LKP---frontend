import "./styles.css";

interface MainMessagesComponentProps {
    color: string;

}

export const MainMessagesComponent = () => {
    return (
        <div className="MainMessagesComponent">
            <article className="MainMessagesComponent__promo">
                <h3 className="MainMessagesComponent__title">Промо</h3>
                <p className="MainMessagesComponent__text">
                    <span className="MainMessagesComponent__text_bold">
                        260
                    </span> вино
                </p>
                <p className="MainMessagesComponent__text">
                    <span className="MainMessagesComponent__text_bold">
                        255
                    </span> напитки алкогольные
                </p>
                <button className="MainMessagesComponent__btn">
                    Доступны дополнительные промо места
                </button>
            </article>
        </div>
    )
}
