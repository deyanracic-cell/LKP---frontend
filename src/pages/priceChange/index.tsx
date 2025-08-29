import { Spin } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { HeaderPriceChangeContainer } from "containers/services/priceChange/header"
import { WaresGroupsContainer } from "containers/services/priceChange/waresGroups"
import { ApplicationsContainer } from "containers/services/priceChange/applications"
import "./styles.css"

const PriceChangePage = () => {
    const loading = useSelector(
        (state: IRootState) => state.priceChange.loading
    )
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
    )
}

export default PriceChangePage
