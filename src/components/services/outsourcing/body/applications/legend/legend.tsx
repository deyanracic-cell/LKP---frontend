import { Flex, Row } from "antd"
import './styles.css'
export const OutsourcingApplicationLegendComponent = () => {
    return (
        <Flex gap={20} justify={'center'} align={'center'} className="legend">
            <Flex
                gap={5}
                justify={'center'}
                align={'center'}
                className="legend__item"
            >
                <div className="legend__item-color legend__item-color_red" />
                <p className="legend__item-text"> - новая</p>
            </Flex>
            <Flex
                gap={5}
                justify={'center'}
                align={'center'}
                className="legend__item"
            >
                <div className="legend__item-color legend__item-color_green" />
                <p className="legend__item-text"> - отработанная</p>
            </Flex>
            <Flex
                gap={5}
                justify={'center'}
                align={'center'}
                className="legend__item"
            >
                <div className="legend__item-color legend__item-color_modifield" />
                <p className="legend__item-text"> - измененная</p>
            </Flex>
        </Flex>
    )
}