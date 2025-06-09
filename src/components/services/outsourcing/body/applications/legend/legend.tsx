import { FC } from "react"
import { Flex } from "antd"
import "./styles.css"

interface OutsourcingApplicationLegendComponentProps {
    redText?: string
    greenText?: string
    yellowText?: string
}

export const OutsourcingApplicationLegendComponent: FC<
    OutsourcingApplicationLegendComponentProps
> = ({ redText, greenText, yellowText }) => {
    return (
        <Flex gap={20} justify="center" align="center" className="legend">
            {redText && (
                <Flex
                    gap={5}
                    justify="center"
                    align="center"
                    className="legend__item"
                >
                    <div className="legend__item-color legend__item-color_red" />
                    <p className="legend__item-text"> - {redText}</p>
                </Flex>
            )}
            {greenText && (
                <Flex
                    gap={5}
                    justify="center"
                    align="center"
                    className="legend__item"
                >
                    <div className="legend__item-color legend__item-color_green" />
                    <p className="legend__item-text"> - {greenText}</p>
                </Flex>
            )}
            {yellowText && (
                <Flex
                    gap={5}
                    justify="center"
                    align="center"
                    className="legend__item"
                >
                    <div className="legend__item-color legend__item-color_modifield" />
                    <p className="legend__item-text"> - {yellowText}</p>
                </Flex>
            )}
        </Flex>
    )
}
