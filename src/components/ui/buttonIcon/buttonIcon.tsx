/* eslint-disable */

import { Tooltip } from "antd/lib"
import "./styles.css"

interface ButtonIconProps {
    title: string
    icon: React.ReactNode
    onClick?: (e: any) => void
    className?: string
    buttonKey?: string
}
export const ButtonIcon: React.FC<ButtonIconProps> = ({
    title,
    icon,
    onClick,
    className,
}) => {
    return (
        <Tooltip title={title}>
            <button
                onClick={onClick}
                className={`ButtonIcon_btn ${className ? className : ""}`}
            >
                {icon}
            </button>
        </Tooltip>
    )
}
