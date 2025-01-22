/* eslint-disable */

import { Flex } from "antd"
import "./styles.css"

interface OutsourcingApplicationLegendComponentProps {
    redText?: string
    greenText?: string
    yellowText?: string
}
export const OutsourcingApplicationLegendComponent: React.FC<
    OutsourcingApplicationLegendComponentProps
> = (props) => {
    return (
        <Flex gap={20} justify={"center"} align={"center"} className="legend">
            {props.redText && (
                <Flex
                    gap={5}
                    justify={"center"}
                    align={"center"}
                    className="legend__item"
                >
                    <div className="legend__item-color legend__item-color_red" />
                    <p className="legend__item-text"> - {props.redText}</p>
                </Flex>
            )}
            {props.greenText && (
                <Flex
                    gap={5}
                    justify={"center"}
                    align={"center"}
                    className="legend__item"
                >
                    <div className="legend__item-color legend__item-color_green" />
                    <p className="legend__item-text"> - {props.greenText}</p>
                </Flex>
            )}
            {props.yellowText && (
                <Flex
                    gap={5}
                    justify={"center"}
                    align={"center"}
                    className="legend__item"
                >
                    <div className="legend__item-color legend__item-color_modifield" />
                    <p className="legend__item-text"> - {props.yellowText}</p>
                </Flex>
            )}
        </Flex>
    )
}
