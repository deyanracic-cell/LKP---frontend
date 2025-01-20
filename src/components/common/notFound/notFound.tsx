import { BaseButton } from "components/ui/BaseButton/BaseButton"
import "./styles.css"

const NotFound: React.FC = () => {
    return (
        <div className="NotFound">
            <div className="NotFound__container">
                <h2 className="NotFound__title">404</h2>
                <p className="NotFound__subtitle">
                    Страница не найдена или отсутствуют права
                </p>
                <BaseButton
                    text="Вернуться на главную"
                    type="link"
                    to="/"
                    width={180}
                />
            </div>
        </div>
    )
}

export default NotFound
