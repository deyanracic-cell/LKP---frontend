/* eslint-disable */

import { Spin } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import "./styles.css"
import { ApplicationContainer } from "containers/services/priceChange/application"

export default function PriceChangeApplicationPage() {
    const loading = useSelector(
        (state: IRootState) => state.priceChange.loading
    )
    return (
        <div id="ApplicationPage" className="ApplicationPage">
            <Spin size="large" spinning={loading}>
                <ApplicationContainer />
            </Spin>
        </div>
    )
}
