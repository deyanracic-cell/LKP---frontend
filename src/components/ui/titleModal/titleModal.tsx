import React from 'react';

import './styles.css';

interface TitleModalProps {
    text: string;
}

export const TitleModal: React.FC<TitleModalProps> = (props) => {
    return <h3 className="TitleModal">{props.text}</h3>;
};
