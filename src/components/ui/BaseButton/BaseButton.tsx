/* eslint-disable */

import './styles.css';
import { NavLink } from 'react-router-dom';

interface BaseButtonProps {
    className?: string;
    to?: string;
    onClick?: (event: any) => void;
    text: string;
    type: 'button' | 'link' | 'submit';
    width?: number;
    disabled?: boolean;
}

export const BaseButton: React.FC<BaseButtonProps> = ({
    className,
    to,
    text,
    type,
    onClick,
    width,
    disabled,
}) => {
    switch (type) {
        case 'button':
            return (
                <button
                    disabled={disabled}
                    className={`BaseButton ${className ? className : ''}`}
                    style={{ maxWidth: width ? width + 'px' : '100%' }}
                    type={type}
                    onClick={onClick}
                >
                    <p className="BaseButton__text">{text}</p>
                </button>
            );
        case 'submit':
            return (
                <button
                    disabled={disabled}
                    className={`BaseButton ${className ? className : ''}`}
                    style={{ maxWidth: width ? width + 'px' : '100%' }}
                    type={type}
                    onClick={onClick}
                >
                    <p className="BaseButton__text">{text}</p>
                </button>
            );
        case 'link':
            return (
                <NavLink
                    className={`BaseButton ${className ? className : ''}`}
                    style={{ maxWidth: width ? width + 'px' : '100%' }}
                    to={to ? to : '/'}
                >
                    <p className="BaseButton__text">{text}</p>
                </NavLink>
            );
        default:
            return null;
    }
};
