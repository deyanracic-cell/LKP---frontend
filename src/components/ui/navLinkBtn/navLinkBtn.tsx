import './styles.css'
import { NavLink } from "react-router-dom"

interface NavLinkBtnProps {
    key: string;
    className?: string;
    to: string;
    text: string;
}

export const NavLinkBtn:React.FC<NavLinkBtnProps> = ({key, className, to, text}) => {
    return (
        <NavLink key={key} className={`NavLinkBtn ${className}`} to={to}>
            <p className='NavLinkBtn__text'>
                {text}
            </p>
        </NavLink>
    )
}
 