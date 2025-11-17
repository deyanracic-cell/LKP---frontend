import { FC, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Popover, Row } from 'antd';
import {
    IOutsourcingAddDayInfo,
    IOutsourcingApplications,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types';
import { filterApplicationsByDateAndTask } from 'components/services/outsourcing/utils';
import dayjs from 'dayjs';
import { IRootState } from 'redux/reducers/state';

import './styles.css';

interface EmployeeEmploymentCellProps {
    record: IOutsourcingApplicationsTableRow;
    row: IOutsourcingApplications;
    clickApplicationAddDay: (data: IOutsourcingAddDayInfo) => void;
}

export const EmployeeEmploymentCell: FC<EmployeeEmploymentCellProps> = ({
    record,
    row: data,
    clickApplicationAddDay,
}) => {
    const stateOutsourcing = useSelector((state: IRootState) => state.outsourcing);

    const [totalPlannedCount, setTotalPlannedCount] = useState(0);
    const [totalFactCount, setTotalFactCount] = useState(0);
    const [assignedEmployees, setAssignedEmployees] = useState<string[]>([]);
    const [dataAddDay, setDataAddDay] = useState<IOutsourcingAddDayInfo>(
        {} as IOutsourcingAddDayInfo,
    );

    useEffect(() => {
        if (stateOutsourcing.applicationEmployeesByDate) {
            const filteredEmployees = filterApplicationsByDateAndTask(
                record,
                data,
                stateOutsourcing.applicationEmployeesByDate,
            );
            if (filteredEmployees.length > 0) {
                const {
                    shopId,
                    directionId,
                    typeWorkId,
                    timeStart,
                    timeEnd,
                    gender,
                    guidTask,
                    date,
                    direction,
                    typeWork,
                    shop,
                } = filteredEmployees[0];
                const guidStringTaskArr = filteredEmployees.map(
                    (employees) => employees.guidStringTask,
                );

                setDataAddDay({
                    shopId,
                    directionId,
                    typeWorkId,
                    timeStart,
                    timeEnd,
                    gender,
                    guidTask,
                    date,
                    guidStringTask: guidStringTaskArr,
                    direction,
                    typeWork,
                    shop,
                });

                setTotalPlannedCount(() =>
                    filteredEmployees.reduce((acc, curr) => acc + curr.countPlan, 0),
                );
                setTotalFactCount(() => filteredEmployees.filter((e) => e.countFact > 0).length);
                setAssignedEmployees(() =>
                    filteredEmployees
                        .filter((e) => e.employee !== '')
                        .map((e) => e.employee)
                        .sort(),
                );
            }
        }
    }, [record, data, stateOutsourcing.applicationEmployeesByDate]);

    const cellContent = useMemo(() => {
        return (
            <div className="EmployeeEmploymentCell__cell">
                <p className="EmployeeEmploymentCell__cellText">
                    {totalPlannedCount}/{totalFactCount}
                </p>
                <p className="EmployeeEmploymentCell__cellText">
                    {data.timeStart ? dayjs(data.timeStart, 'HH:mm:ss').format('HH') : ''}-
                    {data.timeEnd ? dayjs(data.timeEnd, 'HH:mm:ss').format('HH') : ''}
                </p>
            </div>
        );
    }, [totalPlannedCount, totalFactCount, data.timeStart, data.timeEnd]);

    return (
        <Row
            onClick={() => clickApplicationAddDay(dataAddDay)}
            gutter={[0, 0]}
            justify="center"
            align="middle"
        >
            {totalFactCount > 0 && totalFactCount !== totalPlannedCount ? (
                <>
                    <Popover
                        className={`outsourcing-td ${
                            totalPlannedCount === totalFactCount
                                ? 'outsourcing-satisfied'
                                : 'outsourcing-not-satisfied'
                        }`}
                        content={assignedEmployees.map((e) => (
                            <div>{e}</div>
                        ))}
                        title="Назначен сотрудник:"
                    >
                        {cellContent}
                    </Popover>

                    <Popover
                        className="outsourcing-td outsourcing-satisfied"
                        content={assignedEmployees.map((e) => (
                            <div>{e}</div>
                        ))}
                        title="Назначен сотрудник:"
                    >
                        {cellContent}
                    </Popover>
                </>
            ) : (
                <Popover
                    className={`outsourcing-td ${
                        totalPlannedCount === totalFactCount
                            ? 'outsourcing-satisfied'
                            : 'outsourcing-not-satisfied'
                    }`}
                    content={assignedEmployees.map((e) => (
                        <div>{e}</div>
                    ))}
                    title="Назначен сотрудник:"
                >
                    {cellContent}
                </Popover>
            )}

            {Boolean(data.changePlan) && (
                <Popover
                    className="outsourcing-td outsourcing-change-plan"
                    content={assignedEmployees.map((e) => (
                        <div>{e}</div>
                    ))}
                    title="Назначен сотрудник:"
                >
                    {cellContent}
                </Popover>
            )}
        </Row>
    );
};
