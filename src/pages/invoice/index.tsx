import React from 'react'
import { InvoicesContainer } from 'containers/services/invoice/invoices'
import { RegisterContainer } from 'containers/services/invoice/register'
import { LAYOUT_HEIGHT, PADDING_MAIN } from 'const/constants'
import { HeaderContainer } from 'containers/services/invoice/header'
import { Col, Modal, Row, Spin } from 'antd'
import { RegisterDataContainer } from 'containers/services/invoice/registerData'
import { InvoiceDataContainer } from 'containers/services/invoice/invoice'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { InvoiceDataModalContainer } from 'containers/services/invoice/invoice/modal'
import { TransferContainer } from 'containers/services/invoice/transfer'

export default function InvoicePage() {
    const stateLoadingCommon = useSelector(
        (state: IRootState) => state.invoices.loadingCommon
    )
    return (<div id="invoice-content" style={{ padding: PADDING_MAIN, height: LAYOUT_HEIGHT, overflow:"auto"}}> 
            <Spin size='large' spinning={stateLoadingCommon}>
            <HeaderContainer/>

            <Row style={{maxHeight: 'var(--CONTENT_WITHOUT_HEAD_HEIGHT)', height: 'var(--CONTENT_WITHOUT_HEAD_HEIGHT)'}}>
               <Col flex="1 0 68%" className='invoices' style={{ maxHeight: '70%', height: '70%', overflowY: "auto"}}>
               {/* <Col flex="1 0 70%" style={{marginRight: '0px', height: '250px'}}> */}
                    <InvoicesContainer />                   
                </Col> 
               <Col flex="1 0 2%" style={{ maxHeight: '70%', height: '70%', paddingLeft: '6px'}}>  
                    <TransferContainer/>                
                </Col> 
               <Col flex="1 0 30%" style={{ maxHeight: '70%', overflowY: "auto", paddingLeft: '6px'}}>  
                    <InvoiceDataContainer />                 
                    <RegisterDataContainer />                 
                </Col> 
               <Col flex="1 0 100%" className="registers" style={{ height: '30%'}}>
                    <RegisterContainer />                    
                </Col> 
            </Row>
            </Spin>
            <InvoiceDataModalContainer />   
        </div>

/* <div id="invoice-content" style={{ padding: PADDING_MAIN, height: LAYOUT_HEIGHT, overflow:"auto"}}> 
<Spin size='large' spinning={stateLoadingCommon}>
<HeaderContainer/>

<Row style={{maxHeight: 'var(--CONTENT_WITHOUT_HEAD_HEIGHT)', height: 'var(--CONTENT_WITHOUT_HEAD_HEIGHT)'}}>
    <Row style={{ minHeight: '70%', width: '100%'}}>
        <Col flex="1 0 70%" className='invoices' style={{ maxHeight: '100%', height: '100%', overflowY: "auto"}}>
                <InvoicesContainer />                   
            </Col> 
        <Col flex="1 0 30%" style={{ maxHeight: '100%', overflowY: "auto", paddingLeft: '16px'}}>  
                <InvoiceDataContainer />                 
                <RegisterDataContainer />                 
            </Col> 
    </Row>
    <Row style={{ maxHeight: '30%', width: '100%'}}>
        <Col flex="1 0 100%" className="registers" style={{ height: '100%', paddingTop: '16px'}}>
                <RegisterContainer />                    
        </Col> 
    </Row>
</Row>
</Spin>
</div> */
    )
}
