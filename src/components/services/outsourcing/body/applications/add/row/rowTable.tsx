import { FC } from 'react';

import { Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import type { TableProps as RcTableProps } from 'rc-table/lib/Table';

interface IOutsourcingApplicationRowAddTableProps {
    columns: ColumnsType;
    tableRows: RcTableProps['data'];
}

export const OutsourcingApplicationRowAddTableComponent: FC<
    IOutsourcingApplicationRowAddTableProps
> = ({ columns, tableRows }) => {
    return (
        <Table
            id="addRow-table"
            rowKey={1}
            className="outsourcing-table OutsourcingApplicationRowAddTableComponent"
            columns={columns}
            dataSource={tableRows}
            bordered
            pagination={false}
            size="small"
            scroll={{ x: 'max-content' }}
            sticky
        />
    );
};
