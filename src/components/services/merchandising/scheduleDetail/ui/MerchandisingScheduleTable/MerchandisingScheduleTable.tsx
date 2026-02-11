import React, { Key, memo, useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Pagination, Table, TableProps } from 'antd';
import { SortOrder } from 'antd/es/table/interface';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising';
import {
    filteredWorkingHoursSelector,
    getMerchandisingScheduleDetailSelectors,
} from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';
import { IScheduleDetail, IWorkingHour } from 'types/merchandisingScheduleDetail';
import { classNames } from 'utils/classNames/classNames';
import { GroupedStoresWithScheduleDeliveryByDate } from 'utils/merchandising';

import { useMerchandisingTableColumns } from './ui/MerchandisingTableColumns/merchandisingTableColumns';

import cls from './MerchandisingScheduleTable.module.scss';

interface MerchandisingScheduleTableProps {
    className?: string;
    loading?: boolean;
    storesWithScheduleDelivery: GroupedStoresWithScheduleDeliveryByDate;
    period?: IScheduleDetail['period'];
    multiMode?: boolean;
    selectedKeys: IWorkingHour[];
    setSelectedKeys: (workingHours: IWorkingHour[]) => void;
}

export const MerchandisingScheduleTable = memo(
    ({
        className,
        loading,
        storesWithScheduleDelivery,
        period,
        multiMode,
        selectedKeys,
        setSelectedKeys,
    }: MerchandisingScheduleTableProps) => {
        const workingHours = useSelector(filteredWorkingHoursSelector);

        const { selectedWorkingHours } = useSelector(getMerchandisingScheduleDetailSelectors);

        const [page, setPage] = useState(1);
        const [pageSize, setPageSize] = useState(25);
        const [sortOrder, setSortOrder] = useState<SortOrder>(null);

        // Сортируем весь массив перед пагинацией
        const sortedWorkingHours = useMemo(() => {
            if (!sortOrder) return workingHours;

            return [...workingHours].sort((a, b) => {
                const comparison = (a.merchandiserName ?? '').localeCompare(
                    b.merchandiserName ?? '',
                    'ru',
                );
                return sortOrder === 'ascend' ? comparison : -comparison;
            });
        }, [workingHours, sortOrder]);

        const total = sortedWorkingHours.length;
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const offset = (page - 1) * pageSize;

        const handleResetSort = useCallback(() => {
            setSortOrder(null);
            setPage(1);
        }, []);

        const { merchandisingTableColumns } = useMerchandisingTableColumns({
            storesWithScheduleDelivery,
            period,
            offset,
            sortOrder,
            onResetSort: handleResetSort,
        });

        const tblRef: Parameters<typeof Table>[0]['ref'] = React.useRef(null);

        const { setSelectedWorkingHours } = useMerchandisingScheduleDetailPageActions();

        const onRow = useCallback(
            (record: IWorkingHour): React.HTMLAttributes<HTMLTableRowElement> => ({
                onClick: () => {
                    if (record.guid) {
                        setSelectedWorkingHours([record]);
                    }
                },
            }),
            [setSelectedWorkingHours],
        );

        const rowSelection = useMemo<TableProps<IWorkingHour>['rowSelection']>(() => {
            if (!multiMode) return undefined;

            return {
                type: 'checkbox',
                selectedRowKeys: selectedKeys.map((r) => r.guid).filter(Boolean) as Key[],
                onChange: (_keys, rows) => {
                    setSelectedKeys(rows);
                },
                preserveSelectedRowKeys: true,

                selections: [
                    {
                        key: 'select-all-data',
                        text: 'Выбрать все данные',
                        onSelect: () => {
                            // выделяем вообще все рабочие часы, а не только текущую страницу
                            setSelectedKeys(sortedWorkingHours);
                        },
                    },
                    {
                        key: 'clear-all-data',
                        text: 'Очистить все данные',
                        onSelect: () => {
                            setSelectedKeys([]);
                        },
                    },
                ],
            };
        }, [multiMode, selectedKeys, setSelectedKeys, sortedWorkingHours]);

        const pagedData = useMemo(
            () => sortedWorkingHours.slice(start, end),
            [sortedWorkingHours, start, end],
        );

        const handleTableChange = useCallback<NonNullable<TableProps<IWorkingHour>['onChange']>>(
            (_pagination, _filters, sorter) => {
                const newSortOrder = Array.isArray(sorter) ? sorter[0]?.order : sorter.order;
                setSortOrder(newSortOrder ?? null);
            },
            [],
        );

        return (
            <div className={classNames(cls.MerchandisingScheduleTable, {}, [className])}>
                <div className={cls.TableWrap}>
                    <Table
                        sticky
                        bordered
                        rowKey="guid"
                        dataSource={pagedData}
                        ref={tblRef}
                        columns={merchandisingTableColumns}
                        loading={loading}
                        rowHoverable={false}
                        onRow={onRow}
                        onChange={handleTableChange}
                        rowClassName={(record) => {
                            return selectedWorkingHours.some((el) => el.guid === record.guid)
                                ? 'highlightedRow-light'
                                : '';
                        }}
                        rowSelection={rowSelection}
                        pagination={false}
                        scroll={{ x: 'max-content' }}
                    />
                </div>

                <Pagination
                    current={page}
                    pageSize={pageSize}
                    total={total}
                    onChange={(p, ps) => {
                        setPage(p);
                        setPageSize(ps);
                    }}
                    showSizeChanger={false}
                    style={{ marginLeft: 'auto' }}
                />
            </div>
        );
    },
);
