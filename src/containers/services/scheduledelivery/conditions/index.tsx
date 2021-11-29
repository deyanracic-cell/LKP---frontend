import React, { useState, useEffect, useRef } from 'react'
import TableScheduleConditions from 'components/services/scheduledelivery/body/scheduleConditions'
import { PageHeader, Collapse} from 'antd'
import {
    ScheduleConditionsPropsType
} from 'types'

const { Panel } = Collapse;
function ScheduleDeliveryConditionsContainer(
    props: ScheduleConditionsPropsType
) {
    
    const [collapseTblConditions, setCollaspeTblConditions] = useState(false);
    const myRef2 = useRef(null)
    
    useEffect(() => {
        setTimeout(() => //@ts-ignore
        myRef2.current ? myRef2.current.scrollIntoView({ behavior: 'smooth' }) : ''
        , 400)
        //@ts-ignore
        // rowRef.current.scrollIntoView({ behavior: 'smooth' });
        //@ts-ignore
        // document.getElementById('test').scrollIntoView({ behavior: 'smooth' });
    },[myRef2, myRef2.current, collapseTblConditions]);
    
    return (
        <Collapse expandIconPosition="right" ghost onChange={() => setCollaspeTblConditions(!collapseTblConditions)}>
            <Panel                         
            header={<PageHeader
            className="site-page-header head-conditions"
            backIcon={false}
            title="УСЛОВИЯ ПОСТАВКИ"
            extra={[<div ref={myRef2}></div>]}
        />} key="1">
                    <TableScheduleConditions
                        tableContent={props.tableConditionsContent}
                        handleSearch={props.handleSearch}
                        handleReset={props.handleReset}
                        loading={props.loadingConditions}
                    />
            </Panel>
        </Collapse>
    )
}

export default ScheduleDeliveryConditionsContainer
