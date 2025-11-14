/* eslint-disable */
import { FC, ReactNode } from 'react';

import './styles.css';

interface ButtonDashedProps {
    icon?: ReactNode;
    onClick?: (event: any) => void;
    className?: string;
    disabled?: boolean;
    text: string;
    width?: number;
}
export const ButtonDashed: FC<ButtonDashedProps> = ({
    icon,
    onClick,
    className,
    disabled,
    text,
    width,
}) => {
    return (
        <button
            onClick={onClick}
            className={`ButtonDashed ${className || ''}`}
            style={{ maxWidth: width ? `${width}px` : '100%' }}
            disabled={disabled}
            type="button"
        >
            <p className="ButtonDashed__text">{text}</p>
            {icon && <div className="ButtonDashed__icon">{icon}</div>}
        </button>
    );
};
