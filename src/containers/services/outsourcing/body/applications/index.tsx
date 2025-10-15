/* eslint-disable */
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Spin } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { outsourcingApi } from 'api/outsourcing/api';
import {
    IOrderForOutsourcingApplications,
    IOutsourcingAddDayInfo,
    IOutsourcingApplications,
    IOutsourcingApplicationsRequest2,
    IOutsourcingApplicationsTableRow,
    IPaginationForOutsourcingApplications,
    IRow,
} from 'api/outsourcing/types';
import { OutsourcingApplicationsComponent } from 'components/services/outsourcing/body/applications';
import {
    getApplicationEmployees,
    getGroupEmployeesByDateAndTask,
} from 'components/services/outsourcing/utils';
import { applicationsExample } from 'const/applicationsExample';
import dayjs from 'dayjs';
import { getWeekDay } from 'modules/weeksday';
import { outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { DateFormat } from 'types';

import { OutsourcingApplicationDayAddContainer } from './add/day';
import { OutsourcingApplicationRowAddContainer } from './add/row/row';
import { EmployeeEmploymentCell } from './cell/employeeCount';
import { transformFilter } from './utils';

import './styles.css';

export const OutsourcingApplicationsContainer = () => {
    const dispatch = useAppDispatch();
    const { applicationEmpoyees, filtersForApplications, reloadApplications } = useSelector(
        (state: IRootState) => state.outsourcing,
    );
    const { currentSupplier } = useSelector((state: IRootState) => state.user);
    const [tableContent, setTableContent] = useState<IOutsourcingApplicationsTableRow[]>([]);
    const [addRowRecord, setAddRowRecord] = useState({} as IOutsourcingApplicationsTableRow);
    const [visibleAddRow, setVisibleAddRow] = useState(false);
    const [visibleAddDay, setVisibleAddDay] = useState(false);
    const [addDayRecord, setAddDayRecord] = useState<IOutsourcingAddDayInfo>(
        {} as IOutsourcingAddDayInfo,
    );
    const [pagination, setPagination] = useState<IPaginationForOutsourcingApplications>({
        pageNumber: 1,
        pageSize: 10,
    });
    const [sortParam, setSortParam] = useState<IOrderForOutsourcingApplications | null>(null);

    const [getOutsourcingApplication, { data: applications2, isLoading: isLoadingApplications }] =
        outsourcingApi.endpoints.getOutsourcingApplications2.useMutation();

    useEffect(() => {
        handleFetch();
    }, []);

    const handleFetch = async () => {
        const { period } = filtersForApplications;
        const payload: IOutsourcingApplicationsRequest2 = {
            supplierId: currentSupplier.id,
            // dateFrom: dayjs(period.startDate, DateFormat.toStringDDDot).format(),
            // dateTo: dayjs(period.endDate, DateFormat.toStringDDDot).format(),
            dateFrom: dayjs('01.01.2025', DateFormat.toStringDDDot).format(),
            dateTo: dayjs('31.12.2025', DateFormat.toStringDDDot).format(),
            pagination: {
                pageNumber: pagination.pageNumber,
                pageSize: pagination.pageSize,
            },
            filter: transformFilter(filtersForApplications),
            order: sortParam ? [sortParam] : [],
        };

        // try {
        //     const res = await getOutsourcingApplication(payload).unwrap();
        //     console.log('res', res);
        // } catch (e) {
        //     // обработка ошибки
        // }
    };

    const applications = applicationsExample;

    const changeApplicationRows = (rows: IRow[]): IOutsourcingApplicationsTableRow[] => {
        const result: IOutsourcingApplicationsTableRow[] = [];
        rows.forEach((row) => {
            const obj = {
                key: '', // составной уникальный ключ, для дальнейшего обновления данных
                shop: row.shop.value,
                shopId: row.shop.id,
                typeWork: row.typeWork.value,
                typeWorkId: row.typeWork.id,
                direction: row.direction.value,
                directionId: row.direction.id,
                guidStringTask: '',
                gender: row.gender,
                comment: '',
                timeStart: row.timeStart,
                timeEnd: row.timeEnd,
                outsourcingApplication: row.outsourcingApplication,
            };
            row.outsourcingApplication.forEach((d) => {
                // @ts-ignore
                obj[d.date] = d;
            });
            // @ts-ignore
            result.push(obj);
        });

        return result;
    };

    useEffect(() => {
        if (applications?.rows?.length !== 0) {
            // TODO изменение контента для таблице сделать в момент запроса в transformResponse
            const applicationsFiltered = changeApplicationRows(applications?.rows);
            setTableContent(applicationsFiltered);
            dispatch(
                outsourcingActions.setApplicationEmployees(
                    getApplicationEmployees(applicationsFiltered),
                ),
            );
            dispatch(
                outsourcingActions.setApplicationEmployeesByDate(
                    getGroupEmployeesByDateAndTask(applicationsFiltered),
                ),
            );
        }
    }, [applications, dispatch]);

    useEffect(() => {
        if (reloadApplications) {
            // refreshTableApplications();
            dispatch(outsourcingActions.setReloadApplications(false));
        }
    }, [reloadApplications, dispatch, applications]);

    const clickApplicationAddRow = (record: IOutsourcingApplicationsTableRow) => {
        setAddRowRecord(record);
        setVisibleAddRow(true);
    };

    const clickApplicationAddDay = (data: IOutsourcingAddDayInfo) => {
        setAddDayRecord(data);
        setVisibleAddDay(true);
    };

    const columns: ColumnsType<IOutsourcingApplicationsTableRow> = useMemo(() => {
        const { period } = filtersForApplications;
        const cols: ColumnsType<IOutsourcingApplicationsTableRow> = [];

        const dailyTotals = applicationEmpoyees.reduce<
            Record<string, { countFact: number; countPlan: number }>
        >((acc, a) => {
            const key = a.date;
            if (!acc[key]) {
                acc[key] = { countFact: 0, countPlan: 0 };
            }

            if (a.employee.length > 0) {
                acc[key].countFact += 1;
            }

            acc[key].countPlan += 1;
            return acc;
        }, {});

        let d = dayjs(period.startDate, DateFormat.toStringDDDot);
        const end = dayjs(period.endDate, DateFormat.toStringDDDot);

        while (d.isSame(end) || d.isBefore(end)) {
            const dateKey = d.format('YYYY-MM-DD');
            const totals = dailyTotals[dateKey] ?? { countFact: 0, countPlan: 0 };

            cols.push({
                key: `col-${dateKey}`,
                title: d.format('DD.MM'),
                className: 'head-dt OutsourcingApplicationsContainer__cell',
                align: 'center',
                width: 45,
                children: [
                    {
                        key: `col-${dateKey}-wd`,
                        title: getWeekDay(d.isoWeekday())?.toUpperCase(),
                        align: 'center',
                        className: 'outsourcing-datetd OutsourcingApplicationsContainer__cell',
                        children: [
                            {
                                key: `col-${dateKey}-cell`,
                                title: `${totals.countPlan}/${totals.countFact}`,
                                dataIndex: dateKey,
                                align: 'center',
                                className:
                                    'outsourcing-datetd outsourcing-datetd_top OutsourcingApplicationsContainer__cell',
                                render: (
                                    value: IOutsourcingApplications | undefined,
                                    record: IOutsourcingApplicationsTableRow,
                                ) => {
                                    if (!value) return null;

                                    return (
                                        <EmployeeEmploymentCell
                                            record={record}
                                            row={value}
                                            clickApplicationAddDay={clickApplicationAddDay}
                                        />
                                    );
                                },
                            },
                        ],
                    },
                ],
            });

            d = d.add(1, 'day');
        }

        return cols;
    }, [applicationEmpoyees, filtersForApplications]);

    return (
        <Spin spinning={isLoadingApplications} delay={300}>
            <OutsourcingApplicationsComponent
                tableContent={tableContent}
                columnsAdd={columns}
                clickApplicationAddRow={clickApplicationAddRow}
                pagination={pagination}
                setPagination={setPagination}
                sortParam={sortParam}
                setSortParam={setSortParam}
                total={100 ?? 0} // TODO обязательно с бэка
            />
            <OutsourcingApplicationRowAddContainer
                visible={visibleAddRow}
                setVisible={setVisibleAddRow}
                addRowRecord={addRowRecord}
                refreshTableApplications={() => {}}
            />
            <OutsourcingApplicationDayAddContainer
                visible={visibleAddDay}
                setVisible={setVisibleAddDay}
                addDayRecord={addDayRecord}
                refreshTableApplications={() => {}}
            />
        </Spin>
    );
};
