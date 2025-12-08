import { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Button, DatePicker, DatePickerProps, Flex, Table } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { useLazyGetMerchandiserSchedulesQuery } from 'api/merchandiserScheduleReport/api';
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
    const [pagination, setPagination] = useState({ current: 1, pageSize: 25 });

    const [applied, setApplied] = useState<{
        start: Dayjs;
        end: Dayjs;
        merch: string[];
        stores: string[];
    } | null>(null);

    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);

    const dateColumns = useMemo(() => {
        if (!applied) return [];
        return createDateColumns(applied.start, applied.end);
    }, [applied]);

    const [loadSchedules, { data, isFetching, isLoading }] = useLazyGetMerchandiserSchedulesQuery();

    const columns: CustomColumnsType = useMemo(
        () => [
            {
                title: '№',
                key: '__index',
                dataIndex: 'key',
                fixed: 'left',
                width: 40,
                render: (_value, _record, index) =>
                    (pagination.current - 1) * pagination.pageSize + index + 1,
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
        [dateColumns, pagination],
    );

    const dataSource = useMemo(() => {
        return applied ? (data?.data ?? []) : [];
    }, [applied, data?.data]);

    const onApply = useCallback(() => {
        if (!range || !range[0] || !range[1] || !supplierId) return;

        const [start, end] = range;

        const nextApplied = {
            start,
            end,
            merch: merchIds,
            stores: storeIds,
        };

        setApplied(nextApplied);

        setPagination((prev) => ({ ...prev, current: 1 }));

        loadSchedules(
            {
                startDate: start.startOf('day').format(DateFormat.toStringYYY),
                endDate: end.endOf('day').format(DateFormat.toStringYYY),
                merchandiser: merchIds.length ? JSON.stringify(merchIds) : undefined,
                store: storeIds.length ? JSON.stringify(storeIds) : undefined,
                supplierId,
            },
            false,
        );
    }, [range, merchIds, storeIds, supplierId, loadSchedules]);

    const onReset = useCallback(() => {
        setRange(null);
        setMerchIds([]);
        setStoreIds([]);
        setApplied(null);
    }, []);

    const stores = useSelector(getMerchandisingAvailableStores);

    const disabledBtn = useMemo(() => {
        return !supplierId || !range || !range[0] || !range[1] || isFetching || isLoading;
    }, [range, supplierId, isFetching, isLoading]);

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
            columns,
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
                        loading={isFetching || isLoading}
                    >
                        Сформировать
                    </Button>

                    <Button onClick={onReset} disabled={isFetching || isLoading}>
                        Сбросить
                    </Button>
                </Flex>

                <Table
                    rowKey={(r, index) => `${r.merchandiserName}|${r.storeName}|${index}`}
                    loading={isLoading || isFetching}
                    dataSource={dataSource}
                    columns={columns}
                    bordered
                    size="small"
                    scroll={{ x: 1100, y: 600 }}
                    pagination={{
                        ...pagination,
                        showSizeChanger: false,
                        onChange: (page, pageSize) => setPagination({ current: page, pageSize }),
                    }}
                />
            </Flex>
        </>
    );
};

export default MerchandisingScheduleReport;
