/* eslint-disable */

import { Popover, Row } from 'antd';
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsTableAddTableRow,
} from 'api/outsourcing/types';
import { useEffect, useState } from 'react';
import './styles.css';

interface OutsourcingApplicationRowEmploymentCellProps {
    record: IOutsourcingApplicationsTableAddTableRow;
    row: IOutsourcingApplications;
    onClick: (value: boolean) => boolean;
    totalAssignedEmployeesInfo: string[];
}

export const OutsourcingApplicationRowEmploymentCell: React.FC<
    OutsourcingApplicationRowEmploymentCellProps
> = ({ record, row: data, onClick, totalAssignedEmployeesInfo }) => {
    const [isAssigned, setIsAssigned] = useState(false);
    const [isLineTotal, setIsLineTotal] = useState(false);

    const findAssignedEmployee = (
        record: IOutsourcingApplicationsTableAddTableRow,
        data: IOutsourcingApplications,
    ) => {
        const isAssigned = record.outsourcingApplication.some(
            (emp: any) =>
                (emp.employeeGuid === record.employeeGuid ||
                    emp.guidEmployee === record.employeeGuid) &&
                emp.date === data.date,
        );
        if (record.employee === 'Итого') {
            setIsLineTotal(true);
        } else {
            setIsLineTotal(false);
        }
        setIsAssigned(isAssigned);
    };
    useEffect(() => {
        findAssignedEmployee(record, data);
    }, [record, data]);

    const handleClickCell = () => {
        onClick(isAssigned);
    };

    return (
        <Row
            onClick={handleClickCell}
            gutter={[0, 0]}
            justify={'center'}
            align={'middle'}
            className={'outsourcingApplicationRowEmploymentCell__row'}
        >
            <Popover
                className={`outsourcing-td ${
                    isLineTotal
                        ? 'outsourcingApplicationRowEmploymentCell__total'
                        : isAssigned
                          ? 'outsourcing-satisfied'
                          : 'outsourcing-not-satisfied'
                }`}
                content={totalAssignedEmployeesInfo.map((e) => (
                    <div>{e}</div>
                ))}
                title={'Назначен сотрудник:'}
            ></Popover>
        </Row>
    );
};
