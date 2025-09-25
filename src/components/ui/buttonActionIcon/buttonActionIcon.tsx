/* eslint-disable */

import { Tooltip } from 'antd/lib';
import './styles.css';

interface ButtonActionIconProps {
    title: string;
    className: string;
    icon: React.ReactNode;
    onClick?: (value: any) => void;
}

export const ButtonActionIcon: React.FC<ButtonActionIconProps> = (props) => {
    return (
        <Tooltip title={props.title}>
            <button
                type="button"
                className={`ButtonActionIcon ${props.className ? props.className : ''}`}
                onClick={props.onClick}
            >
                {props.icon}
            </button>
        </Tooltip>
    );
};
