/* eslint-disable */

import { Table } from 'antd';

interface OutsourcingApplicationRowAddTableProps {
    columns: any[];
    newTableRows: any[];
}

export const OutsourcingApplicationRowAddTableComponent: React.FC<
    OutsourcingApplicationRowAddTableProps
> = (props) => {
    return (
        <Table
            // rowKey={(record) => `${record.id}-${record.date}`}
            rowKey={1}
            className="outsourcing-table OutsourcingApplicationRowAddTableComponent"
            id="addRow-table"
            // loading={props.loading}
            columns={props.columns}
            dataSource={props.newTableRows}
            bordered
            pagination={false}
            size="small"
            scroll={{ x: 'max-content' }}
            // rowClassName={(record, index) =>
            //     'outsourcing-tr ' +
            //     (index % 2 === 0
            //         ? 'table-row-light'
            //         : 'table-row-dark')
            // }
            sticky
        />
    );
};
