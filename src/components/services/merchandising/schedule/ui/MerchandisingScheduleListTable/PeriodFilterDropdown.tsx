import { useCallback, useEffect, useMemo, useState } from 'react';

import { Button, DatePicker, Flex, Space } from 'antd';
import type { FilterDropdownProps } from 'antd/es/table/interface';
import dayjs, { Dayjs } from 'dayjs';

type Props = FilterDropdownProps & {
    initialValue?: string[];
    onApply: (months: string[]) => void;
};

const getAllMonthsOfYear = (y: Dayjs) =>
    Array.from({ length: 12 }, (_, i) => y.month(i).startOf('month'));

export const PeriodFilterDropdown = ({ confirm, clearFilters, initialValue, onApply }: Props) => {
    const initMonths = useMemo(
        () => (initialValue ?? []).map((s) => dayjs(s).startOf('month')),
        [initialValue],
    );
    const initYear = initMonths[0] ? initMonths[0].startOf('year') : null;

    const [year, setYear] = useState<Dayjs | null>(initYear);
    const [months, setMonths] = useState<Dayjs[]>(initMonths);

    const [monthOpen, setMonthOpen] = useState(false);

    const disabledDate = useCallback(
        (current: Dayjs) => !!year && current.year() !== year.year(),
        [year],
    );

    // смена года: сразу выбираем все месяцы года
    const onChangeYear = (val: Dayjs | null) => {
        if (!val) {
            setYear(null);
            setMonths([]);
            return;
        }
        const y = val.startOf('year');
        setYear(y);
        setMonths(getAllMonthsOfYear(y));
    };

    // выбор месяцев: если год ещё не зафиксирован — позже зафиксируем в mousedown-обработчике;
    // тут лишь нормализуем список в выбранном году (если он уже есть)
    const onChangeMonths = (vals: (Dayjs | null)[] | Dayjs | null) => {
        const list = Array.isArray(vals) ? (vals.filter(Boolean) as Dayjs[]) : vals ? [vals] : [];
        if (!list.length) {
            setMonths([]);
            return;
        }
        const normalized = list.map((m) => m.startOf('month'));
        setMonths(() => {
            if (!year) return normalized; // год зафиксируем ниже в mousedown
            const y = year.year();
            return normalized.filter((m) => m.year() === y);
        });
    };

    useEffect(() => {
        const onDocMouseDown = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const dropdown = target.closest('.ant-picker-dropdown');
            if (!dropdown) return;

            // клик именно по ячейке месяца:
            const monthCell = target.closest('.ant-picker-month-panel .ant-picker-cell');
            if (!monthCell) return;

            const yearBtn = dropdown.querySelector<HTMLElement>('.ant-picker-year-btn');
            const yNum = yearBtn ? parseInt(yearBtn.innerText, 10) : NaN;
            if (Number.isNaN(yNum)) return;

            if (!year) {
                setYear(dayjs().year(yNum).startOf('year'));
                return;
            }

            if (year.year() !== yNum) {
                e.preventDefault();
                e.stopPropagation();
            }
        };

        if (monthOpen) {
            document.addEventListener('mousedown', onDocMouseDown, true);
        }

        return () => {
            document.removeEventListener('mousedown', onDocMouseDown, true);
        };
    }, [monthOpen, year, setYear]);

    const apply = () => {
        const payload = months.map((m) => m.format('YYYY-MM-01'));
        onApply(payload);
        confirm();
    };

    const reset = () => {
        setYear(null);
        setMonths([]);
        onApply([]);
        clearFilters?.();
        confirm();
    };

    return (
        <div style={{ padding: 8, width: 320 }}>
            <Flex vertical gap={8}>
                <span>Год:</span>
                <DatePicker
                    picker="year"
                    format="YYYY"
                    value={year}
                    allowClear
                    onChange={onChangeYear}
                    style={{ width: '100%' }}
                />

                <span>Период (месяцы):</span>
                <DatePicker
                    multiple
                    picker="month"
                    format="MM.YYYY"
                    value={months}
                    allowClear
                    disabledDate={disabledDate}
                    onOpenChange={setMonthOpen}
                    onChange={onChangeMonths}
                    style={{ width: '100%' }}
                />

                <Space style={{ marginTop: 8 }}>
                    <Button size="small" type="primary" onClick={apply}>
                        ОК
                    </Button>
                    <Button size="small" onClick={reset}>
                        Сбросить
                    </Button>
                </Space>
            </Flex>
        </div>
    );
};
