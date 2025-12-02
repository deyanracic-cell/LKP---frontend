/* eslint-disable */
import { FC, ReactNode, CSSProperties } from 'react';

import './styles.css';

interface ButtonDashedProps {
    icon?: ReactNode;
    onClick?: (event: any) => void;
    className?: string;
    disabled?: boolean;
    text: string;
    width?: number;
    style?: CSSProperties;
}
export const ButtonDashed: FC<ButtonDashedProps> = ({
    icon,
    onClick,
    className,
    disabled,
    text,
    width,
    style,
}) => {
    return (
        <button
            onClick={onClick}
            className={`ButtonDashed ${className || ''}`}
            style={{ maxWidth: width ? `${width}px` : '100%', ...style }}
            disabled={disabled}
            type="button"
        >
            <p className="ButtonDashed__text">{text}</p>
            {icon && <div className="ButtonDashed__icon">{icon}</div>}
        </button>
    );
};
