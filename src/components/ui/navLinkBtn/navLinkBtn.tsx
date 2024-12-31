import './styles.css'
import { NavLink } from "react-router-dom"

interface NavLinkBtnProps {
    className?: string
    to: string
    text: string
}

export const NavLinkBtn: React.FC<NavLinkBtnProps> = ({
    className,
    to,
    text,
}) => {
    return (
        <NavLink className={`NavLinkBtn ${className}`} to={to}>
            <p className="NavLinkBtn__text">{text}</p>
        </NavLink>
    )
}
 