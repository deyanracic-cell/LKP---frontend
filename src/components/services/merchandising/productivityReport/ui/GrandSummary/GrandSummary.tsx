import { memo } from 'react';

import { Table } from 'antd';
import { computeGrandTotals, fmtSecs } from 'utils/merchandising';

export const GrandSummary = memo(({ grand }: { grand: ReturnType<typeof computeGrandTotals> }) => (
    <Table.Summary fixed>
        <Table.Summary.Row className="grand-total-row">
            <Table.Summary.Cell index={0}>Итого</Table.Summary.Cell>
            <Table.Summary.Cell index={1} />
            <Table.Summary.Cell index={2} />
            <Table.Summary.Cell index={3} />
            <Table.Summary.Cell index={4} />
            <Table.Summary.Cell index={5}>{grand.quantity}</Table.Summary.Cell>
            <Table.Summary.Cell index={6}>
                {grand.skuPerHour.toLocaleString('ru-RU', { maximumFractionDigits: 2 })}
            </Table.Summary.Cell>
            <Table.Summary.Cell index={7}>{fmtSecs(grand.secondsPlan)}</Table.Summary.Cell>
            <Table.Summary.Cell index={8}>{fmtSecs(grand.secondsFact)}</Table.Summary.Cell>
            <Table.Summary.Cell index={9}>{fmtSecs(grand.secondsDivergence)}</Table.Summary.Cell>
        </Table.Summary.Row>
    </Table.Summary>
));
