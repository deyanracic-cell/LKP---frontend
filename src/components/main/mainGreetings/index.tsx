/* eslint-disable */

import { Spin } from "antd/lib"
import "./styles.css"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { BaseButton } from "components/ui/BaseButton/BaseButton"

interface MainGreetingsComponentProps {
    userName: string | null
}

export const MainGreetingsComponent: React.FC<MainGreetingsComponentProps> = (
    props
) => {
    return (
        <div className="MainGreetingsComponent">
            <Spin spinning={Boolean(!props.userName)} delay={300}>
                <div className="MainGreetingsComponent__info">
                    <TitlePage
                        title={`Добрый день, ${
                            props.userName ? props.userName : ""
                        }!`}
                    />
                </div>
                {/* // ВРЕМЕННО СКРЫЛИ
                <BaseButton text="Подробный отчет" type="button" width={143} /> */}
            </Spin>
        </div>
    )
}
