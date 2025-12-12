import { FC, useEffect, useState } from 'react';

import { Popover, Row } from 'antd';
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsTableAddTableRow,
} from 'api/outsourcing/types';

import './styles.css';

interface OutsourcingApplicationRowEmploymentCellProps {
    record: IOutsourcingApplicationsTableAddTableRow;
    row: IOutsourcingApplications;
    onClick: (value: boolean) => boolean;
    totalAssignedEmployeesInfo: string[];
}

export const OutsourcingApplicationRowEmploymentCell: FC<
    OutsourcingApplicationRowEmploymentCellProps
> = ({ record, row: data, onClick, totalAssignedEmployeesInfo }) => {
    const [isAssigned, setIsAssigned] = useState(false);
    const [isLineTotal, setIsLineTotal] = useState(false);

    const findAssignedEmployee = (
        currRecord: IOutsourcingApplicationsTableAddTableRow,
        currData: IOutsourcingApplications,
    ) => {
        const res = currRecord.outsourcingApplication.some(
            (emp) =>
                (emp.employeeGuid === currRecord.employeeGuid ||
                    emp.guidEmployee === currRecord.employeeGuid) &&
                emp.date === currData.date,
        );

        if (currRecord.employee === 'Итого') {
            setIsLineTotal(true);
        } else {
            setIsLineTotal(false);
        }
        setIsAssigned(res);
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
            justify="center"
            align="middle"
            className="outsourcingApplicationRowEmploymentCell__row"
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
                title="Назначен сотрудник:"
            />
        </Row>
    );
};
