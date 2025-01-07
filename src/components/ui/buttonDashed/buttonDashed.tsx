import './styles.css'

interface ButtonDashedProps {
    icon: React.ReactNode
    onClick?: () => void
    className?: string
    disabled?: boolean
    text: string
}
export const ButtonDashed: React.FC<ButtonDashedProps> = ({
    icon,
    onClick,
    className,
    disabled,
    text,
}) => {
    return (
        <button
            onClick={onClick}
            className={`ButtonDashed ${className ? 'className' : ''}`}
            disabled={disabled}
        >
            <p className="ButtonDashed__text">{text}</p>
            <div className="ButtonDashed__icon">{icon}</div>
        </button>
    )
}
