import './styles.css'

interface TitleModalProps {
    text: string;
}

export const TitleModal: React.FC<TitleModalProps> = ({ text }) => {
    return <h3 className="TitleModal">{text}</h3>
}
