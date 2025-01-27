/* eslint-disable */

import "./styles.css"

interface ButtonActionIconProps {
    className: string
    icon: React.ReactNode
    onClick?: (value: any) => void
}

export const ButtonActionIcon: React.FC<ButtonActionIconProps> = ({
    className,
    icon,
    onClick,
}) => {
    return (
        <button
            type="button"
            className={`ButtonActionIcon ${className ? className : ""}`}
            onClick={onClick}
        >
            {icon}
        </button>
    )
}
