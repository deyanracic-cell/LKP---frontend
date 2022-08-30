import { Button, Result } from 'antd';
import { LAYOUT_HEIGHT } from 'const/constants';
import React from 'react';
import './styles.css';


 const NotFound: React.FC = () => {
    return (
        <Result
          status="404"
          style={{height: LAYOUT_HEIGHT}}
          title="404"
          subTitle="Страница не найдена или отсутствуют права"
          extra={<Button href='/' type="primary">На главную</Button>}
        />
    )
}

export default NotFound
