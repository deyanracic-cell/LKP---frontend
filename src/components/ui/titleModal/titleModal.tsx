import { FC } from "react"
import "./styles.css"

interface TitleModalProps {
    text: string
}

export const TitleModal: FC<TitleModalProps> = ({ text }) => {
    return <h3 className="TitleModal">{text}</h3>
}
