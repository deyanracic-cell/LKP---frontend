import React from 'react';
import 'antd/dist/antd.css';
import {Table} from 'antd';


function TableSupplierForm(props: any) {
    return (
        <Table columns={props.columns}
               dataSource={props.tableContent}
               bordered
               size="small"
               pagination={{position: ['bottomRight'], responsive: true}}/>
    )
}

export default TableSupplierForm;



