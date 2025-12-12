import { Spin } from 'antd';

import './styles.css';

const Fallback = () => {
    return (
        <Spin size="large">
            <div className="router-lazy-spin" />
        </Spin>
    );
};

export default Fallback;
