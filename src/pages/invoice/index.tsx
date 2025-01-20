import React from "react"
import { InvoicesContainer } from "containers/services/invoice/invoices"
import { RegisterContainer } from "containers/services/invoice/register"
import { LAYOUT_HEIGHT, PADDING_MAIN } from "const/constants"
import { HeaderContainer } from "containers/services/invoice/header"
import { Col, Row, Spin } from "antd"
import { RegisterDataContainer } from "containers/services/invoice/registerData"
import { InvoiceDataContainer } from "containers/services/invoice/invoice"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { InvoiceDataModalContainer } from "containers/services/invoice/invoice/modal"
import "./styles.css"

export default function InvoicePage() {
    const stateLoadingCommon = useSelector(
        (state: IRootState) => state.invoices.loadingCommon
    )
    const stateCollapseRegister = useSelector(
        (state: IRootState) => state.invoices.collapseRegisters
    )
    return (
        <div
            id="invoice-content"
            style={{
                padding: PADDING_MAIN,
                height: LAYOUT_HEIGHT,
                overflow: "auto",
            }}
        >
            <Spin size="large" spinning={stateLoadingCommon}>
                <HeaderContainer />

                <Row
                    style={{
                        maxHeight: "var(--CONTENT_WITHOUT_HEAD_HEIGHT)",
                        height: "var(--CONTENT_WITHOUT_HEAD_HEIGHT)",
                    }}
                >
                    <InvoicesContainer />
                    {/* <Col flex="1 0 68%" className={stateCollapseRegister ? 'col-invoices collapse' : 'col-invoices'}>
                    <InvoicesContainer />                   
                </Col> 
               <Col flex="1 0 2%" className={stateCollapseRegister ? 'col-transfer collapse' : 'col-transfer'}>  
                    <TransferContainer/>                
                </Col>  */}
                    <Col
                        flex="1 0 30%"
                        className={
                            stateCollapseRegister
                                ? "col-data collapse"
                                : "col-data"
                        }
                    >
                        <InvoiceDataContainer />
                        <RegisterDataContainer />
                    </Col>
                    <Col
                        flex="1 0 100%"
                        className={
                            stateCollapseRegister
                                ? "col-registers collapse"
                                : "col-registers"
                        }
                    >
                        <RegisterContainer />
                    </Col>
                </Row>
            </Spin>
            <InvoiceDataModalContainer />
        </div>
    )
}
