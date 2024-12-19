import { Spin } from 'antd/lib';
import './styles.css';

interface MainGreetingsComponentProps {
    userName: string | null;
}

export const MainGreetingsComponent: React.FC<MainGreetingsComponentProps> = (
    props
) => {
    return (
        <div className="MainGreetingsComponent">
            <Spin
                spinning={Boolean(!props.userName)}
                delay={300}
            >
                <div className="MainGreetingsComponent__info">
                    <p className="MainGreetingsComponent__title">
                        Добрый день, {props.userName ? props.userName : ''}!
                    </p>
                    <p className="MainGreetingsComponent__subtitle">
                        Ознакомьтесь со статистикой за последний месяц
                    </p>
                </div>
                <button className="MainGreetingsComponent__btn">
                    Подробный отчет
                </button>
            </Spin>
        </div>
    )
}
 
