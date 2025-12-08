import React, { Key, memo, useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Pagination, Table, TableProps } from 'antd';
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

        const total = workingHours.length;
        const [page, setPage] = useState(1);
        const [pageSize, setPageSize] = useState(25);

        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const offset = (page - 1) * pageSize;

        const { merchandisingTableColumns } = useMerchandisingTableColumns({
            storesWithScheduleDelivery,
            period,
            offset,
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
                            setSelectedKeys(workingHours);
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
        }, [multiMode, selectedKeys, setSelectedKeys, workingHours]);

        const pagedData = useMemo(() => workingHours.slice(start, end), [workingHours, start, end]);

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
