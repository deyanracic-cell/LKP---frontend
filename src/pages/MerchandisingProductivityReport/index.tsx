// src/pages/MerchandisingProductivityReport/index.tsx
import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Button, DatePicker, Flex, Form, Table, TableProps } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { IProductivityReportApi } from 'api/merchandisingProductivityReport/types';
import {
    MerchandisersSelect,
    MerchandisingSwitchTo1CWarning,
} from 'components/services/merchandising/common';
import {
    GrandSummary,
    ProductivityTableTitle,
} from 'components/services/merchandising/productivityReport';
import { StoreSelect } from 'components/StoreSelect';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import dayjs, { Dayjs } from 'dayjs';
import duration from 'dayjs/plugin/duration';
import { IRootState } from 'redux/reducers/state';
import { getMerchandisingAvailableStores } from 'selectors/merchandising/merchandising';
import { DateFormat, Row } from 'types';
import { buildRowsByStore, computeGrandTotals, fmtSecs } from 'utils/merchandising';

import { useGetProductivityReportQuery } from '../../api/merchandisingProductivityReport/api';
import { exportProductivityReportToExcel } from '../../utils/merchandising/exportProductivityReportToExcel';

import cls from './merchandisingProductivityReport.module.scss';

dayjs.extend(duration);

const columns: ColumnsType<Row> = [
    {
        title: 'магазин',
        dataIndex: 'storeName',
        key: 'storeName',
        width: 260,
        render: (_v, row) => ('isGroup' in row && row.isGroup ? row.storeName : ''),
    },
    {
        title: 'дата',
        dataIndex: 'date',
        key: 'date',
        width: 120,
        render: (v?: string) => (v ? dayjs(v).format('DD.MM.YYYY') : ''),
    },
    {
        title: 'вид операции',
        dataIndex: 'typeOfOperation',
        key: 'typeOfOperation',
        width: 220,
    },
    {
        title: 'ед.измерения',
        dataIndex: 'unit',
        key: 'unit',
        width: 120,
        render: (v: string | undefined, row) => ('isGroup' in row && row.isGroup ? '' : (v ?? '')),
    },
    {
        title: 'ФИО',
        dataIndex: 'merchandiserName',
        key: 'merchandiserName',
        width: 220,
        render: (v: string | undefined, row) => ('isGroup' in row && row.isGroup ? '' : (v ?? '')),
    },
    {
        title: 'кол-во SKU',
        dataIndex: 'quantity',
        key: 'quantity',
        width: 120,
        className: 'num',
        render: (value: number | undefined) => (value == null ? '' : value.toLocaleString('ru-RU')),
    },
    {
        title: 'SKU в час',
        dataIndex: 'skuPerHour',
        key: 'skuPerHour',
        width: 110,
        className: 'num',
        render: (value: number | undefined) =>
            value == null ? '' : value.toLocaleString('ru-RU', { maximumFractionDigits: 2 }),
    },
    {
        title: 'время план',
        dataIndex: 'secondsPlan',
        key: 'secondsPlan',
        width: 120,
        className: 'num',
        render: (value: number | undefined) => fmtSecs(value),
    },
    {
        title: 'время факт',
        dataIndex: 'secondsFact',
        key: 'secondsFact',
        width: 120,
        className: 'num',
        render: (value: number | undefined) => fmtSecs(value),
    },
    {
        title: 'расхождение',
        dataIndex: 'secondsDivergence',
        key: 'secondsDivergence',
        width: 130,
        className: 'num',
        render: (value: number | undefined) => fmtSecs(value),
    },
];

const MerchandisingProductivityReport = () => {
    const navigate = useNavigate();
    const [form] = Form.useForm();

    const stores = useSelector(getMerchandisingAvailableStores);
    const supplierId = useSelector((s: IRootState) => s.user.currentSupplier.id);

    const [range, setRange] = useState<[Dayjs | null, Dayjs | null] | null>(null);
    const [merchIds, setMerchIds] = useState<string[]>([]);
    const [storeIds, setStoreIds] = useState<string[]>([]);
    const [applied, setApplied] = useState<{
        start: Dayjs;
        end: Dayjs;
        merch: string[];
        stores: string[];
    } | null>(null);

    const queryArgs = useMemo(() => {
        if (!applied || !supplierId) return null;
        return {
            startDate: applied.start.startOf('day').format(DateFormat.toStringYYY),
            endDate: applied.end.endOf('day').format(DateFormat.toStringYYY),
            merchandiser: applied.merch.length ? JSON.stringify(applied.merch) : undefined,
            store: applied.stores.length ? JSON.stringify(applied.stores) : undefined,
            supplierId,
        };
    }, [applied, supplierId]);

    const { data, isFetching, isLoading } = useGetProductivityReportQuery(queryArgs!, {
        skip: !queryArgs,
    });

    const blocks = useMemo<IProductivityReportApi[]>(() => data?.data ?? [], [data?.data]);
    const rows = useMemo(() => buildRowsByStore(blocks), [blocks]);
    const grand = useMemo(() => computeGrandTotals(rows), [rows]);

    const [expandedRowKeys, setExpandedRowKeys] = useState<React.Key[]>([]);

    const topLevelGroupKeys = useMemo(
        () =>
            rows
                .filter((r) => 'isGroup' in r && r.isGroup && (r.children?.length ?? 0) > 0)
                .map((r) => r.key),
        [rows],
    );

    const allGroupsExpanded = useMemo(
        () =>
            topLevelGroupKeys.length > 0 &&
            topLevelGroupKeys.every((k) => expandedRowKeys.includes(k)),
        [topLevelGroupKeys, expandedRowKeys],
    );

    const onToggleExpandAll = useCallback(() => {
        setExpandedRowKeys(allGroupsExpanded ? [] : topLevelGroupKeys);
    }, [allGroupsExpanded, topLevelGroupKeys]);

    const uiPeriod = useMemo(() => {
        const start = range?.[0] ?? null;
        const end = range?.[1] ?? null;
        if (!start && !end) return '— — —';
        return `${dayjs(start).format(DateFormat.toStringDDDot)} — ${dayjs(end).format(
            DateFormat.toStringDDDot,
        )}`;
    }, [range]);

    const disabledBtn = useMemo(() => !supplierId, [supplierId]);

    const onApply = useCallback(() => {
        if (!range || !range[0] || !range[1] || !supplierId) return;
        setApplied({
            start: dayjs(range[0]),
            end: range[1],
            merch: merchIds,
            stores: storeIds,
        });
    }, [range, merchIds, storeIds, supplierId]);

    const onReset = useCallback(() => {
        setRange(null);
        setMerchIds([]);
        setStoreIds([]);
        setApplied(null);
    }, []);

    const renderTableTitle = useCallback(
        () => (
            <ProductivityTableTitle
                period={uiPeriod}
                allGroupsExpanded={allGroupsExpanded}
                onToggleExpandAll={onToggleExpandAll}
            />
        ),
        [uiPeriod, allGroupsExpanded, onToggleExpandAll],
    );

    const renderTableSummary = useCallback<NonNullable<TableProps<Row>['summary']>>(
        () => (data?.data.length ? <GrandSummary grand={grand} /> : null),
        [data?.data.length, grand],
    );

    const getRowClassName: NonNullable<TableProps<Row>['rowClassName']> = (row) => {
        if ('isGroup' in row && row.isGroup) return 'store-group-row';
        if ('isAgg' in row && row.isAgg) return 'agg-row';
        if ('isDetail' in row && row.isDetail) return 'detail-row';
        return '';
    };

    const onExport = useCallback(() => {
        if (!rows.length) return;
        exportProductivityReportToExcel({
            rows,
            columns,
        });
    }, [rows]);

    return (
        <Form form={form}>
            <Flex vertical gap={20}>
                <PageHeader
                    className={cls.header}
                    backIcon={false}
                    title={
                        <Flex gap={16} vertical>
                            <MerchandisingSwitchTo1CWarning />
                            <TitlePage title="Отчет по продуктивности" />
                        </Flex>
                    }
                    extra={[
                        <BaseButton type="button" text="Назад" onClick={() => navigate(-1)} />,
                        <BaseButton
                            text="Экспорт в Excel"
                            type="button"
                            onClick={onExport}
                            disabled={!rows.length}
                        />,
                    ]}
                />

                <Flex wrap gap={12} align="center">
                    <DatePicker.RangePicker
                        value={range}
                        onChange={(v) => setRange(v)}
                        allowClear
                        format="DD.MM.YYYY"
                    />

                    <MerchandisersSelect
                        supplierId={supplierId}
                        style={{ width: '20%' }}
                        maxTagCount="responsive"
                        value={merchIds}
                        onChange={setMerchIds}
                    />

                    <StoreSelect
                        placeholder="Магазины"
                        value={storeIds}
                        onChange={setStoreIds}
                        options={stores}
                        style={{ width: '20%' }}
                    />

                    <Button
                        onClick={onApply}
                        disabled={disabledBtn}
                        className="green completingApplication__update"
                        size="middle"
                        htmlType="button"
                    >
                        Сформировать
                    </Button>

                    <Button onClick={onReset}>Сбросить</Button>
                </Flex>

                <div id="printable">
                    <Table<Row>
                        className={cls.table}
                        rowKey="key"
                        columns={columns}
                        dataSource={rows}
                        loading={isLoading || isFetching}
                        pagination={false}
                        size="middle"
                        scroll={{ x: true, y: 560 }}
                        expandable={{
                            expandedRowKeys,
                            onExpandedRowsChange: (keys) => setExpandedRowKeys(Array.from(keys)),
                            columnWidth: 24,
                            expandIconColumnIndex: 0,
                        }}
                        title={renderTableTitle}
                        summary={renderTableSummary}
                        rowClassName={getRowClassName}
                    />
                </div>
            </Flex>
        </Form>
    );
};

export default MerchandisingProductivityReport;
