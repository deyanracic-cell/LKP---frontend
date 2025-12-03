import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Flex, TablePaginationConfig } from 'antd';
import { useGetScheduleQuery } from 'api/merchandisingSchedule/api';
import {
    MerchandisingSwitchTo1CWarning,
    MerchandisingViewSwitcher,
} from 'components/services/merchandising/common';
import {
    MerchandisingScheduleListTable,
    ScheduleToolbar,
} from 'components/services/merchandising/schedule';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import dayjs from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { getStartFromPage } from 'utils/getStartFromPage';

import {
    DateFilter,
    IScheduleItem,
    IScheduleStatusEnum,
    NumberFilter,
    PeriodFilter,
    ResponsibleFilter,
    ScheduleFilter,
    StatusFilter,
} from '../../types/merchandisingSchedule';

import cls from './styles.module.scss';

dayjs.locale('ru');

const limit = 10;

const MerchandisingSchedulePage = () => {
    const navigate = useNavigate();

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const [page, setPage] = useState<number>(1);
    const [periodMonths, setPeriodMonths] = useState<string[]>([]); // << локальный период
    const periodFilterLocal = useMemo<PeriodFilter | null>(() => {
        return periodMonths.length ? { id: 'period', value: periodMonths } : null;
    }, [periodMonths]);

    const [numberValue, setNumberValue] = useState('');
    const [statusValues, setStatusValues] = useState<IScheduleStatusEnum[]>([]);

    const numberFilter = useMemo<NumberFilter | null>(() => {
        const v = numberValue.trim();
        return v ? { id: 'number', value: v } : null;
    }, [numberValue]);

    const statusFilter = useMemo<StatusFilter | null>(() => {
        return statusValues.length ? { id: 'status', value: statusValues } : null;
    }, [statusValues]);

    const [dateValue, setDateValue] = useState('');

    const dateFilter = useMemo<DateFilter | null>(() => {
        return dateValue ? { id: 'date', value: dateValue } : null;
    }, [dateValue]);

    const [authorValue, setAuthorValue] = useState('');

    const authorFilter = useMemo<ResponsibleFilter | null>(() => {
        const v = authorValue.trim();
        return v ? { id: 'responsible', value: v } : null;
    }, [authorValue]);

    const filtersForApi = useMemo(() => {
        const arr: ScheduleFilter = [];
        if (periodFilterLocal) arr.push(periodFilterLocal);
        if (numberFilter) arr.push(numberFilter);
        if (statusFilter) arr.push(statusFilter);
        if (dateFilter) arr.push(dateFilter);
        if (authorFilter) arr.push(authorFilter);
        return arr.length ? arr : undefined;
    }, [periodFilterLocal, numberFilter, statusFilter, dateFilter, authorFilter]);

    const { data, isLoading, refetch } = useGetScheduleQuery(
        {
            start: getStartFromPage(page, limit),
            size: limit,
            filter: filtersForApi,
            sort: [{ id: 'period', asc: 'true' }],
            supplierId,
        },
        {
            skip: !supplierId,
            refetchOnMountOrArgChange: true,
        },
    );

    const pagination = useMemo(() => {
        return {
            current: page,
            pageSize: limit,
            total: data?.total ?? 0,
            showSizeChanger: false,
        };
    }, [data?.total, page]);

    const handleTableChange = useCallback(
        ({ current }: TablePaginationConfig) => {
            if (current) {
                setPage(current);
            }
        },
        [setPage],
    );

    const onRow = useCallback(
        (record: IScheduleItem): React.HTMLAttributes<HTMLTableRowElement> => ({
            onClick: () => navigate(`/services/merchandising/${record.guid}`),
        }),
        [navigate],
    );

    return (
        <Flex vertical gap={40} className={cls.MerchandisingPage}>
            <PageHeader
                className={cls.header}
                backIcon={false}
                title={
                    <Flex gap={16} vertical>
                        <MerchandisingSwitchTo1CWarning />
                        <Flex gap={16}>
                            <TitlePage title="Мерчандайзинг" />
                            <MerchandisingViewSwitcher />
                        </Flex>
                    </Flex>
                }
                extra={<ScheduleToolbar onRefresh={refetch} />}
            />

            <MerchandisingScheduleListTable
                dataSource={data?.data || []}
                loading={isLoading}
                pagination={pagination}
                onChange={handleTableChange}
                onRow={onRow}
                rowKey="guid"
                numberFilterValue={numberValue}
                onApplyNumberFilter={(val) => {
                    setNumberValue(val);
                    setPage(1);
                }}
                statusFilterValue={statusValues}
                onApplyStatusFilter={(vals) => {
                    setStatusValues(vals);
                    setPage(1);
                }}
                dateFilterValue={dateValue}
                onApplyDateFilter={(val) => {
                    setDateValue(val);
                    setPage(1);
                }}
                authorFilterValue={authorValue}
                onApplyAuthorFilter={(val) => {
                    setAuthorValue(val);
                    setPage(1);
                }}
                periodFilterValue={periodMonths}
                onApplyPeriodFilter={(months) => {
                    setPeriodMonths(months);
                    setPage(1);
                }}
            />
        </Flex>
    );
};

export default MerchandisingSchedulePage;
