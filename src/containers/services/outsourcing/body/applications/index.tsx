import { SetStateAction, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

import { Spin } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { outsourcingApi } from 'api/outsourcing/api';
import {
    IOrderForOutsourcingApplications,
    IOutsourcingAddDayInfo,
    IOutsourcingApplications,
    IOutsourcingApplicationsRequest,
    IOutsourcingApplicationsTableRow,
    IPaginationForOutsourcingApplications,
} from 'api/outsourcing/types';
import { OutsourcingApplicationsComponent } from 'components/services/outsourcing/body/applications';
import {
    getApplicationEmployees,
    getGroupEmployeesByDateAndTask,
} from 'components/services/outsourcing/utils';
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

const resolveState = <T,>(action: SetStateAction<T>, prev: T): T => {
    return typeof action === 'function' ? (action as (arg: T) => T)(prev) : action;
};

const DEFAULT_PAGINATION: IPaginationForOutsourcingApplications = {
    pageNumber: 1,
    pageSize: 10,
};

export const OutsourcingApplicationsContainer = () => {
    const dispatch = useAppDispatch();
    const {
        applicationEmpoyees,
        filtersForApplications,
        reloadApplications,
        applicationsData,
        applicationsPagination,
        applicationsSortParam,
    } = useSelector((state: IRootState) => state.outsourcing);
    const { currentSupplier } = useSelector((state: IRootState) => state.user);
    const [addRowRecord, setAddRowRecord] = useState({} as IOutsourcingApplicationsTableRow);
    const [visibleAddRow, setVisibleAddRow] = useState(false);
    const [visibleAddDay, setVisibleAddDay] = useState(false);
    const [addDayRecord, setAddDayRecord] = useState<IOutsourcingAddDayInfo>(
        {} as IOutsourcingAddDayInfo,
    );
    const pagination = applicationsPagination ?? DEFAULT_PAGINATION;
    const sortParam = applicationsSortParam ?? null;

    const [
        getOutsourcingApplication,
        { data: dataApi, isLoading: isLoadingApplications, reset: resetApplicationsResult },
    ] = outsourcingApi.endpoints.getOutsourcingApplications.useMutation();
    const currentData = dataApi?.data ?? applicationsData ?? null;
    const tableContent = useMemo(
        () => currentData?.tableContent ?? [],
        [currentData?.tableContent],
    );
    const pagesInfo = useMemo(() => currentData?.pagesInfo, [currentData?.pagesInfo]);
    const applications = useMemo(
        () => currentData?.applications ?? [],
        [currentData?.applications],
    );

    const transformedFilters = useMemo(
        () => transformFilter(filtersForApplications),
        [filtersForApplications],
    );
    const hasRequestFilters = transformedFilters.length > 0;
    const { startDate, endDate } = filtersForApplications.period;

    const fetchApplications = useCallback(async () => {
        if (!reloadApplications) {
            return;
        }

        if (!hasRequestFilters || !startDate || !endDate || !currentSupplier?.id) {
            dispatch(outsourcingActions.setReloadApplications(false));
            return;
        }

        const payload: IOutsourcingApplicationsRequest = {
            supplierId: currentSupplier.id,
            dateFrom: dayjs(startDate, DateFormat.toStringDDDot).format(),
            dateTo: dayjs(endDate, DateFormat.toStringDDDot).format(),
            pagination: {
                pageNumber: pagination.pageNumber,
                pageSize: pagination.pageSize,
            },
            filter: transformedFilters,
            order: sortParam ? [sortParam] : [],
        };

        try {
            const response = await getOutsourcingApplication(payload).unwrap();
            dispatch(outsourcingActions.setApplicationsData(response.data));
        } catch (error) {
            /* empty */
        } finally {
            dispatch(outsourcingActions.setReloadApplications(false));
        }
    }, [
        currentSupplier?.id,
        dispatch,
        endDate,
        getOutsourcingApplication,
        hasRequestFilters,
        pagination.pageNumber,
        pagination.pageSize,
        reloadApplications,
        sortParam,
        startDate,
        transformedFilters,
    ]);

    const prevSupplierIdRef = useRef<string | null>(null);

    useEffect(() => {
        const supplierId = currentSupplier?.id ?? null;

        if (!supplierId) {
            prevSupplierIdRef.current = null;
            resetApplicationsResult();
            dispatch(outsourcingActions.setApplicationsData(null));
            return;
        }

        if (prevSupplierIdRef.current && prevSupplierIdRef.current !== supplierId) {
            resetApplicationsResult();
            dispatch(outsourcingActions.setApplicationsData(null));
        }

        prevSupplierIdRef.current = supplierId;
    }, [currentSupplier?.id, dispatch, resetApplicationsResult]);

    useEffect(() => {
        (async () => {
            await fetchApplications();
        })();
    }, [fetchApplications]);

    useEffect(() => {
        if (applications.length > 0 && tableContent.length > 0) {
            dispatch(
                outsourcingActions.setApplicationEmployees(getApplicationEmployees(tableContent)),
            );
            dispatch(
                outsourcingActions.setApplicationEmployeesByDate(
                    getGroupEmployeesByDateAndTask(tableContent),
                ),
            );
        }
    }, [applications.length, dispatch, tableContent]);

    const handleSetPagination = (value: IPaginationForOutsourcingApplications) => {
        const next = resolveState(value, pagination);

        const changed =
            pagination.pageNumber !== next.pageNumber || pagination.pageSize !== next.pageSize;

        if (changed) {
            dispatch(outsourcingActions.setApplicationsPagination(next));
            if (hasRequestFilters) {
                dispatch(outsourcingActions.setReloadApplications(true));
            }
        }
    };

    const handleSetSortParam = (value: IOrderForOutsourcingApplications | null) => {
        const next = resolveState(value, sortParam);

        const changed = sortParam?.id !== next?.id || sortParam?.asc !== next?.asc;

        if (changed) {
            dispatch(outsourcingActions.setApplicationsSortParam(next));
            if (hasRequestFilters) {
                dispatch(outsourcingActions.setReloadApplications(true));
            }
        }
    };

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
                setPagination={handleSetPagination}
                sortParam={sortParam}
                setSortParam={handleSetSortParam}
                total={pagesInfo?.total ?? 0}
                listOfStoresToFilter={currentData?.shop.name || []}
                listOfDirectionToFilter={currentData?.direction || []}
                listOfTypeWorkToFilter={currentData?.typeWork || []}
            />
            <OutsourcingApplicationRowAddContainer
                visible={visibleAddRow}
                setVisible={setVisibleAddRow}
                addRowRecord={addRowRecord}
            />
            <OutsourcingApplicationDayAddContainer
                visible={visibleAddDay}
                setVisible={setVisibleAddDay}
                addDayRecord={addDayRecord}
            />
        </Spin>
    );
};
