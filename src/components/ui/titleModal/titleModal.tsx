import { FC } from 'react';

import './styles.css';

interface ITitleModalProps {
    text: string;
}

export const TitleModal: FC<ITitleModalProps> = ({ text }) => {
    return <h3 className="TitleModal">{text}</h3>;
};
