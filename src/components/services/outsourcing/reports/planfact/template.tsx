import { FC } from 'react';

import { Table } from 'antd';
import { IOutsourcingPlanFactTemplProps } from 'types';

import { buildColumns, generateDays, updateDataSource } from './utils';

import './styles.css';

export const PlanFactTemplate: FC<IOutsourcingPlanFactTemplProps> = ({
    dateFrom,
    dateTo,
    supplier,
    data,
    isPrint,
}) => {
    const days = generateDays(dateFrom, dateTo);
    const columns = buildColumns(days, isPrint);
    const updatedDataSource = updateDataSource(data, days);

    return (
        <div>
            <h2>Расхождение план-факт</h2>
            <div>
                <span>
                    <span className="print-title">Отчётный период:</span>
                    &nbsp; c &nbsp;
                    {dateFrom.toLocaleDateString()} по {dateTo.toLocaleDateString()}
                </span>
            </div>

            <div>
                <span>
                    <span className="print-title">Контрагент:</span>
                    &nbsp;
                    {supplier}
                </span>
            </div>

            <p style={{ marginBottom: '25px' }} />

            <Table
                columns={columns}
                dataSource={updatedDataSource}
                pagination={false}
                scroll={{ x: 'max-content' }}
                className="PlanFactTemplate__table"
                rowClassName={(_, index) =>
                    index === updatedDataSource.length - 1
                        ? 'PlanFactTemplate__tableRowBold'
                        : 'PlanFactTemplate__tableRow'
                }
            />
        </div>
    );
};
