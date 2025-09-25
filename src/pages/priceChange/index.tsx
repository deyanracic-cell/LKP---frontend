import { useSelector } from 'react-redux';

import { Spin } from 'antd';
import { IRootState } from 'redux/reducers/state';

import { ApplicationsContainer } from 'containers/services/priceChange/applications';
import { HeaderPriceChangeContainer } from 'containers/services/priceChange/header';
import { WaresGroupsContainer } from 'containers/services/priceChange/waresGroups';

import './styles.css';

const PriceChangePage = () => {
    const loading = useSelector((state: IRootState) => state.priceChange.loading);

    return (
        <div id="price-change-content" className="PriceChangePage">
            <Spin size="large" spinning={loading}>
                <HeaderPriceChangeContainer />
                <div className="PriceChangePage__main">
                    <WaresGroupsContainer />
                    <ApplicationsContainer />
                </div>
            </Spin>
        </div>
    );
};

export default PriceChangePage;
