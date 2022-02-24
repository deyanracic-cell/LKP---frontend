import React from 'react';
import { Spin } from 'antd';
import './styles.css';


 let Fallback: React.FC = () => {
    return (
            <Spin size="large" tip="Загрузка..." >
                <div className='router-lazy-spin'></div>
            </Spin>
    )
}

export default Fallback
