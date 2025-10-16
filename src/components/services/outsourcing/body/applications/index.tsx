import { Dispatch, FC, SetStateAction, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Pagination, Table, TablePaginationConfig } from 'antd';
import { ColumnsType } from 'antd/es/table';
import type { FilterValue, SorterResult } from 'antd/es/table/interface';
import {
    IOrderForOutsourcingApplications,
    IOutsourcingApplicationsTableRow,
    IPaginationForOutsourcingApplications,
} from 'api/outsourcing/types';
import { IRootState } from 'redux/reducers/state';

import { extractShopAddress } from '../../utils';

import './styles.css';

interface IOutsourcingApplicationsComponentProps {
    tableContent: IOutsourcingApplicationsTableRow[];
    columnsAdd: ColumnsType<IOutsourcingApplicationsTableRow>;
    clickApplicationAddRow: (record: IOutsourcingApplicationsTableRow) => void;
    pagination: IPaginationForOutsourcingApplications;
    setPagination: Dispatch<SetStateAction<IPaginationForOutsourcingApplications>>;
    sortParam: IOrderForOutsourcingApplications | null;
    setSortParam: Dispatch<SetStateAction<IOrderForOutsourcingApplications | null>>;
    total: number;
}

export const OutsourcingApplicationsComponent: FC<IOutsourcingApplicationsComponentProps> = ({
    tableContent,
    columnsAdd,
    clickApplicationAddRow,
    pagination,
    setPagination,
    sortParam,
    setSortParam,
    total,
}) => {
    const [key, setKey] = useState(0);
    const { availableStores } = useSelector((state: IRootState) => state.common);

    const handleTableChange = (
        _: TablePaginationConfig,
        __: Record<string, FilterValue | null>,
        sorter:
            | SorterResult<IOutsourcingApplicationsTableRow>
            | SorterResult<IOutsourcingApplicationsTableRow>[],
    ) => {
        const s = Array.isArray(sorter) ? sorter[0] : sorter;
        const field = s?.field as string | undefined;
        const order = s?.order as 'ascend' | 'descend' | undefined;
        const nextSort = field && order ? { id: field, asc: order === 'ascend' } : null;

        setSortParam(nextSort);
    };

    const columns: ColumnsType<IOutsourcingApplicationsTableRow> = useMemo(() => {
        return [
            {
                title: <p className="OutsourcingApplicationsComponent__headerTitle">Магазины</p>,
                dataIndex: 'shop',
                className: 'OutsourcingApplicationsComponent__shop',
                align: 'left',
                ellipsis: true,
                fixed: 'left',
                width: 90,
                sorter: true,
                sortOrder: sortParam?.id === 'shop' ? (sortParam.asc ? 'ascend' : 'descend') : null,
                render: (shop: string) => {
                    const addressName = extractShopAddress(shop, availableStores);
                    return (
                        <div className="shop-table__position" title={addressName || ''}>
                            <p className="shop-table__text">{shop}</p>
                        </div>
                    );
                },
            },
            {
                title: <p className="OutsourcingApplicationsComponent__headerTitle">Направление</p>,
                dataIndex: 'direction',
                className: 'OutsourcingApplicationsComponent__direction',
                align: 'left',
                ellipsis: true,
                width: 110,
                fixed: 'left',
                sorter: true,
                sortOrder:
                    sortParam?.id === 'direction' ? (sortParam.asc ? 'ascend' : 'descend') : null,
            },
            {
                title: <p className="OutsourcingApplicationsComponent__headerTitle">Вид работы</p>,
                dataIndex: 'typeWork',
                align: 'left',
                ellipsis: true,
                className: 'OutsourcingApplicationsComponent__typeWork',
                width: 120,
                fixed: 'left',
                sorter: true,
                sortOrder:
                    sortParam?.id === 'typeWork' ? (sortParam.asc ? 'ascend' : 'descend') : null,
                render: (typeWork: string, record: IOutsourcingApplicationsTableRow) => {
                    return (
                        <Button
                            type="link"
                            size="small"
                            className="OutsourcingApplicationsComponent__typeWorkBtn"
                            onClick={(event) => {
                                event.stopPropagation();
                                clickApplicationAddRow(record);
                            }}
                        >
                            {typeWork}
                        </Button>
                    );
                },
            },
            {
                title: (
                    <p className="OutsourcingApplicationsComponent__headerTitle">
                        Пол <br />
                        (м/ж)
                    </p>
                ),
                width: 63,
                dataIndex: 'gender',
                className: 'OutsourcingApplicationsComponent__gender',
                align: 'left',
                ellipsis: true,
                fixed: 'left',
            },
            ...columnsAdd,
        ];
    }, [availableStores, clickApplicationAddRow, columnsAdd, sortParam?.asc, sortParam?.id]);

    useEffect(() => {
        setKey((prev) => prev + 1);
    }, [tableContent, columnsAdd]);

    return (
        <div className="OutsourcingTableWrap">
            <Table
                id="outsourcing-table"
                key={key}
                rowKey={(record, index) => {
                    return `${record.shopId}-${record.directionId}-${record.typeWorkId}-${index}`;
                }}
                className="OutsourcingApplicationsComponent"
                columns={columns}
                dataSource={tableContent}
                size="small"
                rowClassName="OutsourcingApplicationsComponent__tableRow"
                sticky
                pagination={false}
                scroll={{ y: 400, x: 'max-content' }}
                onChange={handleTableChange}
                sortDirections={['ascend', 'descend']}
            />
            <div className="OutsourcingTableWrap__pagination">
                <Pagination
                    current={pagination.pageNumber}
                    pageSize={pagination.pageSize}
                    total={total}
                    showSizeChanger
                    pageSizeOptions={[10, 20, 50, 100]}
                    onChange={(p, ps) => setPagination({ pageNumber: p, pageSize: ps })}
                />
            </div>
        </div>
    );
};
