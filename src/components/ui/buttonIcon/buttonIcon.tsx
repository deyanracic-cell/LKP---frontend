import { Tooltip } from "antd/lib"
import './styles.css'

interface ButtonIconProps {
    title: string;
    icon: React.ReactNode;
    onClick?: () => void;
    className?: string;
    key?: string;
}
export const ButtonIcon:React.FC<ButtonIconProps> = ({title, icon, onClick, className, key}) => {
    return (
        <Tooltip title={title} key={key}>
            <button
                onClick={onClick}
                className={`ButtonIcon_btn ${className}`}
            >{icon}</button>
        </Tooltip>
    )
}
 
