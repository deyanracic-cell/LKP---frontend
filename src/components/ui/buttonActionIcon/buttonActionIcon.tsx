/* eslint-disable */

import "./styles.css"

interface ButtonActionIconProps {
    className: string
    icon: React.ReactNode
    onClick?: () => void
}

export const ButtonActionIcon: React.FC<ButtonActionIconProps> = ({
    className,
    icon,
    onClick,
}) => {
    return (
        <button
            className={`ButtonActionIcon ${className ? className : ""}`}
            onClick={onClick}
        >
            {icon}
        </button>
    )
}
