/* eslint-disable */

import { InvoicesContainer } from "containers/services/invoice/invoices"
import { RegisterContainer } from "containers/services/invoice/register"
import { InvoiceHeaderContainer } from "containers/services/invoice/header"
import { Spin } from "antd"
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
    const stateInvoices = useSelector((state: IRootState) => state.invoices)

    return (
        <div
            className="InvoicePage"
            id="invoice-content"
            style={{
                overflow: "auto",
            }}
        >
            <Spin size="large" spinning={stateLoadingCommon}>
                <InvoiceHeaderContainer />

                <div
                    className="InvoicePage__mainContainer"
                    // style={{
                    //     maxHeight: "var(--CONTENT_WITHOUT_HEAD_HEIGHT)",
                    //     height: "var(--CONTENT_WITHOUT_HEAD_HEIGHT)",
                    // }}
                >
                    <InvoicesContainer />
                    {stateInvoices.showInvoiceData ||
                    stateInvoices.showRegisterData ? (
                        <div
                            className={
                                stateCollapseRegister
                                    ? "col-data collapse InvoicePage__invoice"
                                    : "col-data InvoicePage__invoice"
                            }
                        >
                            <InvoiceDataContainer />
                            <RegisterDataContainer />
                        </div>
                    ) : null}
                </div>
                <div
                    className={
                        stateCollapseRegister
                            ? "col-registers collapse InvoicePage__footer"
                            : "col-registers InvoicePage__footer"
                    }
                >
                    <RegisterContainer />
                </div>
            </Spin>
            {/* пока оставил для примера
            <Spin size="large" spinning={stateLoadingCommon}>
                <InvoiceHeaderContainer />

                <Row
                    style={{
                        maxHeight: "var(--CONTENT_WITHOUT_HEAD_HEIGHT)",
                        height: "var(--CONTENT_WITHOUT_HEAD_HEIGHT)",
                    }}
                >
                    <InvoicesContainer />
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
            </Spin> */}
            <InvoiceDataModalContainer />
        </div>
    )
}
