/* eslint-disable */

import React from 'react';
import './styles.css';

interface TitlePageProps {
    title: string;
    className?: string;
}

export const TitlePage: React.FC<TitlePageProps> = ({ title, className }) => (
    <h2 className={`TitlePage ${className ? className : ''}`}>{title}</h2>
);
