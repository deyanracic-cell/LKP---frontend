import React from 'react';

import { Spin } from 'antd';

import './styles.css';

const Fallback: React.FC = () => {
    return (
        // <Spin size="large" tip="Загрузка..." >
        <Spin size="large">
            <div className="router-lazy-spin" />
        </Spin>
    );
};

export default Fallback;
