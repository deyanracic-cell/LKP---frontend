import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { SearchOutlined } from '@ant-design/icons';
import { Button, Flex, Input, Space, Tooltip } from 'antd';
import { ColumnType } from 'antd/es/table';
import { FilterDropdownProps, SortOrder } from 'antd/es/table/interface';
import dayjs, { Dayjs } from 'dayjs';
import dayOfYear from 'dayjs/plugin/dayOfYear';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising';
import { getMerchandisingScheduleDetailSelectors } from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';
import { DateFormat } from 'types';
import { IScheduleDetail, IWorkingHour } from 'types/merchandisingScheduleDetail';
import { GroupedStoresWithScheduleDeliveryByDate } from 'utils/merchandising/groupStoresWithScheduleDeliveryByDate';

import { ScheduleDateThead } from '../../../../../common';
import { MerchandisingScheduleFilters } from '../../../MerchandisingScheduleFilters';
import { ScheduleDateCellRender } from '../ScheduleDateCell/ScheduleDateCellRender';
import { ScheduleMerchandiserCell } from '../ScheduleMerchandiserCell/ScheduleMerchandiserCell';
import { ScheduleStoreCell } from '../ScheduleStoreCell/ScheduleStoreCell';
import { ScheduleWaresGroupsCell } from '../ScheduleWaresGroupsCell/ScheduleWaresGroupsCell';

import cls from './merchandisingTableColumns.module.scss';

dayjs.locale('ru');
dayjs.extend(dayOfYear);

/** для удобства расширяем ant d тип колонок таблицы, чтобы добавлять свои свойства */
interface ICustomColumnType<T> extends ColumnType<T> {
    type?: string;
    date?: Dayjs;
}

/** одна колонки */
export type CustomColumnType = ICustomColumnType<IWorkingHour>;

/** массив колонок */
export type CustomColumnsType = CustomColumnType[];

interface IMerchandisingTableProps {
    storesWithScheduleDelivery: GroupedStoresWithScheduleDeliveryByDate;
    period?: IScheduleDetail['period'];
    offset: number;
    sortOrder?: SortOrder;
    onResetSort?: () => void;
}

const RenderStoreFilterDropdown = ({ confirm, clearFilters }: FilterDropdownProps) => {
    return <MerchandisingScheduleFilters confirm={confirm} clearFilters={clearFilters} />;
};

/**
 * period — строка первого дня месяца (например "2025-08-01").
 * Вернёт массив колонок для каждой даты периода.
 */
function createDateColumns(period?: Dayjs | null): CustomColumnsType {
    const start = dayjs(period).startOf('month');
    const daysInMonth = dayjs(period).daysInMonth();

    const cols: CustomColumnsType = [];
    for (let d = 1; d <= daysInMonth; d += 1) {
        const date = start.date(d);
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

export const useMerchandisingTableColumns = (props: IMerchandisingTableProps) => {
    const { storesWithScheduleDelivery, period, offset, sortOrder, onResetSort } = props;
    const { checkedStores, merchStr } = useSelector(getMerchandisingScheduleDetailSelectors);

    const renderDateThead = (column: CustomColumnType) => {
        return <ScheduleDateThead date={column.date} />;
    };

    const dateColumns = useMemo(() => createDateColumns(period), [period]);

    const { setMerchStr } = useMerchandisingScheduleDetailPageActions();

    const [draft, setDraft] = useState(merchStr);
    useEffect(() => setDraft(merchStr), [merchStr]);

    const merchandisingTableColumns: CustomColumnsType = useMemo(
        () => [
            {
                title: '№',
                key: '__index',
                dataIndex: 'key',
                fixed: 'left',
                width: 40,
                render: (_value, _record, index) => offset + index + 1,
            },
            {
                title: (
                    <Flex justify="space-between" align="center">
                        <span className="textOverflow">Мерчандайзер</span>
                    </Flex>
                ),
                dataIndex: 'merchandiserName',
                key: 'merchandiserName',
                fixed: 'left',
                width: 80,
                className: cls.merchCellTd,
                sorter: true, // Включаем UI сортировки
                sortOrder, // Контролируемое состояние сортировки
                render: (_value, _record) => {
                    return <ScheduleMerchandiserCell workingHour={_record} />;
                },
                filterDropdown: (pr) => {
                    const { confirm, clearFilters } = pr;

                    return (
                        <div style={{ padding: 8, width: 240 }}>
                            <Input
                                placeholder="Введите ФИО"
                                allowClear
                                autoFocus
                                value={draft}
                                onChange={(e) => setDraft(e.target.value)}
                                onPressEnter={() => {
                                    setMerchStr(draft);
                                    onResetSort?.();
                                    confirm();
                                }}
                            />
                            <Space
                                style={{
                                    marginTop: 8,
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <Button
                                    type="primary"
                                    size="small"
                                    onClick={() => {
                                        setMerchStr(draft);
                                        onResetSort?.();
                                        confirm();
                                    }}
                                >
                                    Найти
                                </Button>
                                <Button
                                    size="small"
                                    onClick={() => {
                                        setDraft('');
                                        setMerchStr('');
                                        clearFilters?.();
                                        confirm();
                                    }}
                                >
                                    Сбросить
                                </Button>
                            </Space>
                        </div>
                    );
                },
                filterIcon: (filtered) => (
                    <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
                ),
                filteredValue: merchStr ? [merchStr] : null,
            },

            {
                title: <div className="textOverflow">Контактное лицо</div>,
                dataIndex: 'responsibleName',
                key: 'responsibleName',
                fixed: 'left',
                width: 80,
                render: (_value, _record) => {
                    const name = _record.responsible?.name?.trim() || '';
                    const phone = _record.responsible?.phone?.trim() || '';
                    const email = _record.responsible?.email?.trim() || '';

                    const info = [name, phone, email].filter(Boolean).join(', ');
                    return (
                        <Tooltip
                            title={
                                <div style={{ lineHeight: 1.4 }}>
                                    {name && <div>ФИО: {name}</div>}
                                    {phone && (
                                        <div>
                                            Телефон: <a href={`tel:${phone}`}>{phone}</a>
                                        </div>
                                    )}
                                    {email && (
                                        <div>
                                            Почта: <a href={`mailto:${email}`}>{email}</a>
                                        </div>
                                    )}
                                </div>
                            }
                        >
                            <div className={cls.responsibleInfo}>{info || ''}</div>
                        </Tooltip>
                    );
                },
            },
            {
                title: <div className="textOverflow">Магазины</div>,
                dataIndex: 'storeName',
                key: 'storeName',
                fixed: 'left',
                width: 100,
                className: cls.storesCellTd,
                render: (_value, record) => (
                    <ScheduleStoreCell workingHour={record} className={cls.storesCellContent} />
                ),

                filterDropdown: (fdp) => (
                    <div className={cls.storeFilter}>
                        <RenderStoreFilterDropdown {...fdp} />
                    </div>
                ),
                filteredValue: checkedStores.length ? checkedStores : null,
            },

            {
                title: <div className="textOverflow">Группы товаров</div>,
                key: 'productGroups',
                fixed: 'left',
                width: 60,
                render: (_value, record) => (
                    <ScheduleWaresGroupsCell workingHourGUID={record.guid} />
                ),
            },
            ...dateColumns.map((column) => {
                const columnDate = dayjs(column.date);

                return {
                    ...column,
                    title: renderDateThead(column),
                    width: 20,
                    render: ScheduleDateCellRender({
                        date: columnDate,
                        storesWithScheduleDelivery:
                            storesWithScheduleDelivery[
                                dayjs(columnDate).format(DateFormat.toStringYYY)
                            ],
                    }),
                };
            }),
        ],
        [
            checkedStores,
            dateColumns,
            draft,
            merchStr,
            offset,
            onResetSort,
            setMerchStr,
            sortOrder,
            storesWithScheduleDelivery,
        ],
    );

    return {
        merchandisingTableColumns,
    };
};
