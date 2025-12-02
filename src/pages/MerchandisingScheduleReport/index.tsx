import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Button, DatePicker, DatePickerProps, Flex, Table } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { useGetMerchandiserSchedulesQuery } from 'api/merchandiserScheduleReport/api';
import {
    MerchandisersSelect,
    MerchandisingSwitchTo1CWarning,
    ScheduleDateThead,
} from 'components/services/merchandising/common';
import { StoreSelect } from 'components/StoreSelect';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import dayjs, { Dayjs } from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { getMerchandisingAvailableStores } from 'selectors/merchandising/merchandising';
import { DateFormat } from 'types';
import { SchedulesRow } from 'types/merchandisingScheduleReport';
import { fmtHM } from 'utils/dayjsHelper';

import { BaseButton } from '../../components/ui/BaseButton/BaseButton';
import { exportMerchScheduleToExcel } from '../../utils/merchandising/exportMerchScheduleToExcel';

import cls from './style.module.scss';

dayjs.locale('ru');

/** для удобства расширяем ant d тип колонок таблицы, чтобы добавлять свои свойства */
interface ICustomColumnType<T> extends ColumnType<T> {
    type?: string;
    date?: Dayjs;
}

/** одна колонка */
export type CustomColumnType = ICustomColumnType<SchedulesRow>;

/** массив колонок */
export type CustomColumnsType = CustomColumnType[];

/** генерим колонки по включительному диапазону дат */
function createDateColumns(start: Dayjs, end: Dayjs): CustomColumnsType {
    let from = dayjs(start).startOf('day');
    let to = dayjs(end).startOf('day');
    if (to.isBefore(from)) [from, to] = [to, from];

    const diffDays = to.diff(from, 'day');
    const cols: CustomColumnsType = [];

    for (let i = 0; i <= diffDays; i += 1) {
        const date = from.add(i, 'day');
        const key = date.format('YYYY-MM-DD');

        cols.push({
            title: date.format('DD.MM'),
            dataIndex: key,
            key,
            width: 40,
            type: 'date',
            date,
        });
    }

    return cols;
}

const getYearMonth = (date: Dayjs) => date.year() * 12 + date.month();

export const MerchandisingScheduleReport = () => {
    const navigate = useNavigate();

    const [range, setRange] = useState<[Dayjs | null, Dayjs | null] | null>(null);
    const [merchIds, setMerchIds] = useState<string[]>([]);
    const [storeIds, setStoreIds] = useState<string[]>([]);

    const [applied, setApplied] = useState<{
        start: Dayjs;
        end: Dayjs;
        merch: string[];
        stores: string[];
    } | null>(null);

    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);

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

    const dateColumns = useMemo(() => {
        if (!applied) return [];
        return createDateColumns(applied.start, applied.end);
    }, [applied]);

    const { data, isFetching, isLoading } = useGetMerchandiserSchedulesQuery(queryArgs!, {
        skip: !queryArgs,
    });

    const columns: CustomColumnsType = useMemo(
        () => [
            {
                title: '№',
                key: '__index',
                dataIndex: 'key',
                fixed: 'left',
                width: 40,
                render: (_value, _record, index) => index + 1,
            },
            {
                title: 'Мерчандайзер',
                dataIndex: 'merchandiserName',
                key: 'merchandiserName',
                ellipsis: true,
                fixed: 'left',
                width: 80,
            },
            {
                title: 'Магазин',
                dataIndex: 'storeName',
                key: 'storeName',
                ellipsis: true,
                fixed: 'left',
                width: 100,
            },
            {
                title: 'Ответственный',
                dataIndex: 'responsible',
                key: 'responsible',
                fixed: 'left',
                width: 80,
                ellipsis: true,
            },
            {
                title: 'Группа товаров',
                dataIndex: 'productGroups',
                key: 'productGroups',
                fixed: 'left',
                width: 60,
                ellipsis: true,
            },
            ...dateColumns.map((column) => ({
                ...column,
                title: <ScheduleDateThead date={column.date} />,
                width: 30,
                render: (_value: Dayjs | string, _record: SchedulesRow) => {
                    const day = column.date?.date(); // номер дня месяца (1..31)
                    if (!day) return null;

                    const item = _record.schedule?.find((s) => s.dayNumber === day);
                    if (!item) return null;

                    const start = fmtHM(item.start) || item.start;
                    const end = fmtHM(item.end) || item.end;

                    return (
                        <div className={cls.time} title={`${start}–${end}`}>
                            <span>{start}</span>
                            <span>–</span>
                            <span>{end}</span>
                        </div>
                    );
                },
            })),
            {
                title: 'Итого часов',
                dataIndex: 'totalNumberOfHours',
                key: 'totalNumberOfHours',
                ellipsis: true,
                width: 40,
                align: 'right',
                render: (_value) => _value.toFixed(1),
            },
        ],
        [dateColumns],
    );

    const dataSource = useMemo(() => {
        return applied ? (data?.data ?? []) : [];
    }, [applied, data?.data]);

    const onApply = useCallback(() => {
        if (!range || !range[0] || !range[1] || !supplierId) return;
        setApplied({
            start: range[0],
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

    const stores = useSelector(getMerchandisingAvailableStores);

    const disabledBtn = useMemo(() => {
        return !supplierId || !range || !range[0] || !range[1];
    }, [range, supplierId]);

    const disabledDates: DatePickerProps['disabledDate'] = (current, { from, type }) => {
        if (!from) return false;

        switch (type) {
            case 'year':
                return current.year() !== from.year();

            case 'month':
                return getYearMonth(current) !== getYearMonth(from);

            default:
                return current.year() !== from.year() || current.month() !== from.month();
        }
    };

    const onExport = useCallback(() => {
        if (!dataSource.length) return;
        exportMerchScheduleToExcel({
            data: dataSource,
            columns, // заголовки (включая даты) и порядок — из текущей таблицы
        });
    }, [dataSource, columns]);

    return (
        <>
            <PageHeader
                backIcon={false}
                title={
                    <Flex gap={16} vertical>
                        <MerchandisingSwitchTo1CWarning />
                        <TitlePage title="Отчет график работы мерчандайзеров" />
                    </Flex>
                }
                extra={[
                    <BaseButton type="button" text="Назад" onClick={() => navigate(-1)} />,
                    <BaseButton
                        type="button"
                        text="Экспорт в Excel"
                        onClick={onExport}
                        disabled={!dataSource.length}
                    />,
                ]}
            />

            <Flex vertical gap={20} style={{ marginTop: '20px' }}>
                <Flex wrap gap={12} align="center">
                    <DatePicker.RangePicker
                        value={range}
                        onChange={(v) => setRange(v)}
                        allowClear
                        format="DD.MM.YYYY"
                        disabledDate={disabledDates}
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

                <Table
                    rowKey={(r) => `${r.merchandiser}|${r.store}`}
                    loading={isLoading || isFetching}
                    dataSource={dataSource}
                    columns={columns}
                    bordered
                    size="small"
                    scroll={{ x: 1100, y: 600 }}
                    pagination={false}
                />
            </Flex>
        </>
    );
};

export default MerchandisingScheduleReport;
