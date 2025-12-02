import React, { memo, useCallback, useMemo } from 'react';

import { CalendarOutlined, FilterOutlined, SearchOutlined } from '@ant-design/icons';
import { Table, TableProps } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { FilterDropdownProps } from 'antd/es/table/interface';
import { scheduleStatusLabels } from 'const/merchandising';
import dayjs from 'dayjs';
import { DateFormat } from 'types';
import { IScheduleItem, IScheduleStatusEnum } from 'types/merchandisingSchedule';

import { AuthorFilterDropdown } from './AuthorFilterDropdown';
import { DateFilterDropdown } from './DateFilterDropdown';
import { NumberFilterDropdown } from './NumberFilterDropdown';
import { PeriodFilterDropdown } from './PeriodFilterDropdown';
import { StatusFilterDropdown } from './StatusFilterDropdown';

const PeriodColumn = () => {
    return (_value: IScheduleItem['period']) => {
        const dateFormat = dayjs(_value).format(DateFormat.toStringDDDot);
        return <span>{dateFormat}</span>;
    };
};
type Props = TableProps<IScheduleItem> & {
    numberFilterValue?: string;
    onApplyNumberFilter: (val: string) => void;
    statusFilterValue?: IScheduleStatusEnum[];
    onApplyStatusFilter?: (vals: IScheduleStatusEnum[]) => void;
    dateFilterValue?: string;
    onApplyDateFilter?: (val: string) => void;
    authorFilterValue?: string;
    onApplyAuthorFilter?: (val: string) => void;

    periodFilterValue?: string[];
    onApplyPeriodFilter?: (months: string[]) => void;
};

type AnyCol = ColumnsType<IScheduleItem>[number];

const renderSearchFilterIcon: NonNullable<AnyCol['filterIcon']> = (filtered) => (
    <SearchOutlined style={{ color: filtered ? '#72a534' : undefined }} />
);

const renderGenericFilterIcon: NonNullable<AnyCol['filterIcon']> = (filtered) => (
    <FilterOutlined style={{ color: filtered ? '#72a534' : undefined }} />
);

const renderCalendarFilterIcon: NonNullable<AnyCol['filterIcon']> = (filtered) => (
    <CalendarOutlined style={{ color: filtered ? '#72a534' : undefined }} />
);

export const MerchandisingScheduleListTable = memo((props: Props) => {
    const {
        numberFilterValue,
        onApplyNumberFilter,
        statusFilterValue,
        onApplyStatusFilter,
        dateFilterValue,
        onApplyDateFilter,
        authorFilterValue,
        onApplyAuthorFilter,
        periodFilterValue,
        onApplyPeriodFilter,
        ...rest
    } = props;

    const allStatuses = Object.values(IScheduleStatusEnum);

    const renderNumberFilterDropdown = useCallback(
        (fdp: FilterDropdownProps) => (
            <NumberFilterDropdown
                {...fdp}
                initialValue={numberFilterValue ?? ''}
                onApply={onApplyNumberFilter}
            />
        ),
        [numberFilterValue, onApplyNumberFilter],
    );

    const renderStatusFilterDropdown = useCallback(
        (fdp: FilterDropdownProps) => (
            <StatusFilterDropdown
                {...fdp}
                allStatuses={allStatuses}
                labels={scheduleStatusLabels}
                initialValue={statusFilterValue ?? []}
                onApply={(vals) => onApplyStatusFilter?.(vals)}
            />
        ),
        [allStatuses, onApplyStatusFilter, statusFilterValue],
    );

    const renderAuthorFilterDropdown = useCallback(
        (fdp: FilterDropdownProps) => (
            <AuthorFilterDropdown
                {...fdp}
                initialValue={authorFilterValue ?? ''}
                onApply={(val) => onApplyAuthorFilter?.(val)}
            />
        ),
        [authorFilterValue, onApplyAuthorFilter],
    );

    const renderDateFilterDropdown = useCallback(
        (fdp: FilterDropdownProps) => (
            <DateFilterDropdown
                {...fdp}
                initialValue={dateFilterValue}
                onApply={(val) => onApplyDateFilter?.(val)}
            />
        ),
        [dateFilterValue, onApplyDateFilter],
    );

    const renderPeriodFilterDropdown = React.useCallback(
        (fdp: FilterDropdownProps) => (
            <PeriodFilterDropdown
                {...fdp}
                initialValue={periodFilterValue}
                onApply={(months) => onApplyPeriodFilter?.(months)}
            />
        ),
        [periodFilterValue, onApplyPeriodFilter],
    );

    const TableColumns = useMemo(() => {
        const columns: ColumnsType<IScheduleItem> = [
            {
                title: 'Графики',
                key: 'performance',
                dataIndex: 'performance',
                width: 300,
                render: (value: IScheduleItem['performance']) => <span>{value}</span>,
            },
            {
                title: 'Статус',
                dataIndex: 'status',
                key: 'status',
                width: 300,
                render: (value: IScheduleItem['status']) => (
                    <span>{scheduleStatusLabels[value]}</span>
                ),
                filterDropdown: renderStatusFilterDropdown,
                filterIcon: renderGenericFilterIcon,
                filteredValue: statusFilterValue?.length ? statusFilterValue : null,
            },

            {
                title: 'Период',
                dataIndex: 'period',
                width: 300,
                render: PeriodColumn(),
                filterDropdown: renderPeriodFilterDropdown,
                filterIcon: renderCalendarFilterIcon,
                filteredValue: periodFilterValue?.length ? periodFilterValue : null,
            },

            {
                title: 'Номер',
                dataIndex: 'number',
                width: 300,
                render: (value: IScheduleItem['number']) => <span>{value}</span>,
                filterDropdown: renderNumberFilterDropdown,
                filterIcon: renderSearchFilterIcon,
                filteredValue: numberFilterValue?.trim() ? [numberFilterValue.trim()] : null,
            },
            {
                title: 'Дата',
                dataIndex: 'date',
                width: 300,
                render: (value: IScheduleItem['date']) => (
                    <span>{dayjs(value).format('DD.MM.YYYY HH:mm')}</span>
                ),
                filterDropdown: renderDateFilterDropdown,
                filterIcon: renderCalendarFilterIcon,
                filteredValue: dateFilterValue ? [dateFilterValue] : null,
            },
            {
                title: 'Автор',
                dataIndex: 'responsible',
                width: 300,
                render: (value: IScheduleItem['responsible']) => <span>{value}</span>,
                filterDropdown: renderAuthorFilterDropdown,
                filterIcon: renderSearchFilterIcon,
                filteredValue: authorFilterValue?.trim() ? [authorFilterValue.trim()] : null,
            },

            {
                title: 'Комментарий',
                dataIndex: 'comment',
                key: 'comment',
                width: 'max-content',
            },
        ];

        return columns;
    }, [
        authorFilterValue,
        dateFilterValue,
        numberFilterValue,
        periodFilterValue,
        renderAuthorFilterDropdown,
        renderDateFilterDropdown,
        renderNumberFilterDropdown,
        renderPeriodFilterDropdown,
        renderStatusFilterDropdown,
        statusFilterValue,
    ]);

    return <Table columns={TableColumns} {...rest} />;
});
