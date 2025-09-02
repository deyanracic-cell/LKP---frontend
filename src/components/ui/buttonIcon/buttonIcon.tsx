/* eslint-disable */

import { Tooltip } from 'antd/lib';
import './styles.css';

interface ButtonIconProps {
    title: string;
    icon: React.ReactNode;
    onClick?: (e: any) => void;
    className?: string;
    buttonKey?: string;
    disabled?: boolean;
}
export const ButtonIcon: React.FC<ButtonIconProps> = (props) => {
    return (
        <Tooltip title={props.title}>
            <button
                type="button"
                disabled={props.disabled}
                onClick={props.onClick}
                className={`ButtonIcon_btn ${props.className ? props.className : ''}`}
            >
                {props.icon}
            </button>
        </Tooltip>
    );
};
