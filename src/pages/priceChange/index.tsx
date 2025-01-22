/* eslint-disable */

import React from "react"
import { Col, Row, Spin } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import "./styles.css"
import HeaderPriceChangeContainer from "containers/services/priceChange/header"
import { WaresGroupsContainer } from "containers/services/priceChange/waresGroups"
import { ApplicationsContainer } from "containers/services/priceChange/applications"
import { ApplicationContainer } from "containers/services/priceChange/application"

export default function PriceChangePage() {
    const loading = useSelector(
        (state: IRootState) => state.priceChange.loading
    )
    return (
        <div id="price-change-content">
            <Spin size="large" spinning={loading}>
                <HeaderPriceChangeContainer />

                <Row
                    style={{
                        maxHeight: "var(--CONTENT_WITHOUT_HEAD_HEIGHT)",
                        height: "var(--CONTENT_WITHOUT_HEAD_HEIGHT)",
                    }}
                >
                    <Col flex="1 0 100%" className="col-wares-groups">
                        <WaresGroupsContainer />
                    </Col>
                    <Col flex="1 0 100%" className="col-applications">
                        <ApplicationsContainer />
                    </Col>
                    {/* <InvoicesContainer />   */}
                </Row>
            </Spin>
            <ApplicationContainer />
        </div>
    )
}
