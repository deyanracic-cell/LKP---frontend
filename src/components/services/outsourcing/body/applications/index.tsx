import { FC, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Pagination, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import type { FilterValue, SorterResult, TablePaginationConfig } from 'antd/es/table/interface';
import {
    IOrderForOutsourcingApplications,
    IOutsourcingApplicationsTableRow,
    IPaginationForOutsourcingApplications,
} from 'api/outsourcing/types';
import { openNotification } from 'modules/common';
import { filterList } from 'modules/utils';
import { IRootState } from 'redux/reducers/state';

import { extractShopAddress } from '../../utils';

import './styles.css';

interface IOutsourcingApplicationsComponentProps {
    tableContent: IOutsourcingApplicationsTableRow[];
    columnsAdd: ColumnsType<IOutsourcingApplicationsTableRow>;
    clickApplicationAddRow: (record: IOutsourcingApplicationsTableRow) => void;
    pagination: IPaginationForOutsourcingApplications;
    setPagination: (value: IPaginationForOutsourcingApplications) => void;
    sortParam: IOrderForOutsourcingApplications | null;
    setSortParam: (value: IOrderForOutsourcingApplications | null) => void;
    total: number;
    listOfStoresToFilter: string[];
    listOfDirectionToFilter: string[];
    listOfTypeWorkToFilter: string[];
}

type TableChangeExtra = {
    action?: 'paginate' | 'sort' | 'filter';
};

const isActiveFilter = (
    filter: Record<string, FilterValue | null>,
    extra: TableChangeExtra,
): boolean => {
    if (extra.action !== 'filter') return false;

    return Object.values(filter).some((value) => Array.isArray(value) && value.length > 0);
};

export const OutsourcingApplicationsComponent: FC<IOutsourcingApplicationsComponentProps> = ({
    tableContent,
    columnsAdd,
    clickApplicationAddRow,
    pagination,
    setPagination,
    sortParam,
    setSortParam,
    total,
    listOfStoresToFilter,
    listOfDirectionToFilter,
    listOfTypeWorkToFilter,
}) => {
    const [key, setKey] = useState(0);
    const { availableStores } = useSelector((state: IRootState) => state.common);
    const [hasShownTableFilterWarning, setHasShownTableFilterWarning] = useState(false);

    const handleTableChange = (
        _: TablePaginationConfig,
        filter: Record<string, FilterValue | null>,
        sorter:
            | SorterResult<IOutsourcingApplicationsTableRow>
            | SorterResult<IOutsourcingApplicationsTableRow>[],
        extra: TableChangeExtra,
    ) => {
        const s = Array.isArray(sorter) ? sorter[0] : sorter;
        const field = s?.field as string | undefined;
        const order = s?.order as 'ascend' | 'descend' | undefined;
        const nextSort = field && order ? { id: field, asc: order === 'ascend' } : null;

        setSortParam(nextSort);

        const isFilterConfirmed = isActiveFilter(filter, extra);

        if (isFilterConfirmed && !hasShownTableFilterWarning) {
            openNotification(
                'info',
                '',
                'Табличная фильтрация применима только к текущей странице. При попытке обновления заявок, переходе на другую страницу или при изменении данных запроса в основном фильтре — табличная фильтрация будет сброшена',
            );
            setHasShownTableFilterWarning(true);
        }

        if (!isFilterConfirmed && hasShownTableFilterWarning) {
            setHasShownTableFilterWarning(false);
        }
    };

    const columns = useMemo(() => {
        return [
            {
                title: <p className="OutsourcingApplicationsComponent__headerTitle">Магазины</p>,
                dataIndex: 'shop',
                className: 'OutsourcingApplicationsComponent__shop',
                align: 'left',
                ellipsis: true,
                fixed: 'left',
                width: 110,
                sorter: true,
                sortOrder: sortParam?.id === 'shop' ? (sortParam.asc ? 'ascend' : 'descend') : null,
                filters: filterList(listOfStoresToFilter),
                filterSearch: true,
                onFilter: (value: string, record: IOutsourcingApplicationsTableRow) =>
                    record.shop === value,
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
                width: 130,
                fixed: 'left',
                sorter: true,
                sortOrder:
                    sortParam?.id === 'direction' ? (sortParam.asc ? 'ascend' : 'descend') : null,
                filters: filterList(listOfDirectionToFilter),
                filterSearch: true,
                onFilter: (value: string, record: IOutsourcingApplicationsTableRow) =>
                    record.direction === value,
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
                filters: filterList(listOfTypeWorkToFilter),
                filterSearch: true,
                onFilter: (value: string, record: IOutsourcingApplicationsTableRow) =>
                    record.typeWork === value,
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
                filters: filterList(['М', 'Ж', 'Любой']),
                filterSearch: true,
                onFilter: (value: string, record: IOutsourcingApplicationsTableRow) =>
                    record.gender === value,
            },
            ...columnsAdd,
        ];
    }, [
        availableStores,
        clickApplicationAddRow,
        columnsAdd,
        listOfDirectionToFilter,
        listOfStoresToFilter,
        listOfTypeWorkToFilter,
        sortParam?.asc,
        sortParam?.id,
    ]);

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
                // @ts-ignore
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
