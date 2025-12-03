import React, { memo, useCallback } from 'react';
import { useSelector } from 'react-redux';

import { Flex, Pagination, Table, TablePaginationConfig } from 'antd';
import { FilterValue, SorterResult } from 'antd/lib/table/interface';
import { IMerchandiser } from 'api/merchandisers/types';
import {
    useMerchandisersActions,
    useMerchandisersFiltersActions,
} from 'redux/slices/merchandising';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { MerchandiserStatusEnum } from 'types/merchandisers';
import { classNames } from 'utils/classNames/classNames';

import { useMerchandisersColumns } from './merchandisersTableColumns';

import cls from './MerchandisersTable.module.scss';

interface MerchandisersTableProps {
    className?: string;
    items: IMerchandiser[];
    total?: number;
    pageSize: number;
    currentPage: number;
    loading?: boolean;
    submit: () => void;
}

export const MerchandisersTable = memo((props: MerchandisersTableProps) => {
    const { className, items, total, pageSize, loading, currentPage, submit } = props;

    const { columns } = useMerchandisersColumns({ submit });

    const { setPage, setMerchandiserEditModalOpened, setSelectedMerchandiserGuid } =
        useMerchandisersActions();

    const { setSort, setSearchStr, setStatuses } = useMerchandisersFiltersActions();

    const { selectedMerchandiserGuid } = useSelector(getMerchandisersSelectors);

    const handlePageChange = useCallback(
        (
            pagination: TablePaginationConfig,
            filters: Record<string, FilterValue | null>,
            sorter: SorterResult<IMerchandiser> | SorterResult<IMerchandiser>[],
        ) => {
            const normalizedSorter = Array.isArray(sorter) ? sorter[0] : sorter;

            if (!normalizedSorter?.order) {
                setSort([]);
            }

            if (normalizedSorter?.order && normalizedSorter?.field) {
                setSort([
                    {
                        id: 'fio',
                        asc: String(normalizedSorter?.order === 'ascend'),
                    },
                ]);
            }

            if (filters?.fio === null) {
                setSearchStr('');
                setPage(0);
            } else if (filters?.fio) {
                setSearchStr(String(filters.fio[0]));
                setPage(0);
            }

            if (filters?.status === null) {
                setStatuses([]);
            } else if (filters?.status) {
                setStatuses(filters.status as MerchandiserStatusEnum[]);
            }

            if (pagination?.current) {
                setPage(pagination.current);
            }

            submit();
        },
        [setPage, setSearchStr, setSort, setStatuses, submit],
    );

    const onPaginationChange = useCallback(
        (page: number) => {
            setPage(page);
            submit();
        },
        [setPage, submit],
    );

    const onRow = useCallback(
        (record: IMerchandiser): React.HTMLAttributes<HTMLTableRowElement> => ({
            onClick: () => {
                if (record.guid) {
                    setSelectedMerchandiserGuid(record.guid);
                    setMerchandiserEditModalOpened(true);
                }
            },
        }),
        [setMerchandiserEditModalOpened, setSelectedMerchandiserGuid],
    );

    return (
        <Flex vertical gap={20} className={classNames(cls.MerchandisersTable, {}, [className])}>
            <div className={cls.TableWrap}>
                <Table
                    className={cls.Table}
                    rowKey="guid"
                    loading={loading}
                    dataSource={items}
                    columns={columns}
                    onChange={handlePageChange}
                    onRow={onRow}
                    pagination={false}
                    rowClassName={(record) => {
                        return record.guid === selectedMerchandiserGuid ? 'highlightedRow' : '';
                    }}
                    sticky
                />
            </div>

            <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={total}
                onChange={onPaginationChange}
                showSizeChanger={false}
                style={{ marginLeft: 'auto' }}
            />
        </Flex>
    );
});
