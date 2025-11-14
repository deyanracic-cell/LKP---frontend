import { FC } from 'react';

import './styles.css';

interface TitlePageProps {
    title: string;
    className?: string;
}

export const TitlePage: FC<TitlePageProps> = ({ title, className }) => (
    <h2 className={`TitlePage ${className || ''}`}>{title}</h2>
);
