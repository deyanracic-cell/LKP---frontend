import { Fragment } from 'react';
import { useSelector } from 'react-redux';

import { Divider, Spin } from 'antd';
import { IRootState } from 'redux/reducers/state';

import { ApplicationContainer } from 'containers/services/priceChange/application';

import './styles.css';

const PriceChangeApplicationPage = () => {
    const priceChangeState = useSelector((state: IRootState) => state.priceChange);
    const applicationIds = priceChangeState.editApplicationId;

    return (
        <div id="ApplicationPage" className="ApplicationPage">
            <Spin size="large" spinning={priceChangeState.loading}>
                {(applicationIds || []).map((id, idx) => (
                    <Fragment key={id || idx}>
                        <ApplicationContainer
                            applicationId={id}
                            applicationsCount={applicationIds?.length || 0}
                        />
                        {applicationIds.length - 1 !== idx && <Divider type="horizontal" />}
                    </Fragment>
                ))}
            </Spin>
        </div>
    );
};

export default PriceChangeApplicationPage;
