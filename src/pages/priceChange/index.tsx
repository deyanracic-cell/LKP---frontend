/* eslint-disable */

import React from "react"
import { Col, Row, Spin } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import "./styles.css"
import { HeaderPriceChangeContainer } from "containers/services/priceChange/header"
import { WaresGroupsContainer } from "containers/services/priceChange/waresGroups"
import { ApplicationsContainer } from "containers/services/priceChange/applications"
import { ApplicationContainer } from "containers/services/priceChange/application"

export default function PriceChangePage() {
    const loading = useSelector(
        (state: IRootState) => state.priceChange.loading
    )
    return (
        <div id="price-change-content" className="PriceChangePage">
            <Spin size="large" spinning={loading}>
                <HeaderPriceChangeContainer />

                <div className="PriceChangePage__main">
                    {/* <Col flex="1 0 100%" className="col-wares-groups"> */}
                    <WaresGroupsContainer />
                    {/* </Col> */}
                    {/* <Col flex="1 0 100%" className="col-applications"> */}
                    <ApplicationsContainer />
                    {/* </Col> */}
                    {/* <InvoicesContainer />   */}
                </div>
            </Spin>
            {/* <ApplicationContainer /> модалка переделана в страницу - пока реализация в этой части модалки не требуется*/}
        </div>
    )
}
