import React from 'react';
import { Spin } from 'antd';
import './styles.css';


 let Fallback: React.FC = () => {
    return (
        <div className="router-lazy-spin">
            <Spin tip="Загрузка..." />
        </div>
    )
}

export default Fallback
