import './styles.css'
import React from 'react';
import { useNavigate } from 'react-router-dom';

 const NotFound: React.FC = () => {
    const navigate = useNavigate()
    return (
        <div className="NotFound">
            <div className="NotFound__container">
                <h2 className="NotFound__title">404</h2>
                <p className="NotFound__subtitle">Страница не найдена или отсутствуют права</p>
                <button
                    className="NotFound__btn"
                    onClick={() => navigate('/', { replace: true })}
                >
                    Вернуться на главную
                </button>
            </div>
        </div>
    )
}

export default NotFound
