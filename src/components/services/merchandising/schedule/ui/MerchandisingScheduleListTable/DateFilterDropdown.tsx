import { useEffect, useState } from 'react';

import { Button, DatePicker, Space } from 'antd';
import { FilterDropdownProps } from 'antd/es/table/interface';
import dayjs, { Dayjs } from 'dayjs';

export const DateFilterDropdown = ({
    confirm,
    clearFilters,
    initialValue,
    onApply,
}: FilterDropdownProps & {
    initialValue?: string;
    onApply: (val: string) => void;
}) => {
    const [draft, setDraft] = useState<Dayjs | null>(initialValue ? dayjs(initialValue) : null);
    useEffect(() => setDraft(initialValue ? dayjs(initialValue) : null), [initialValue]);

    const apply = () => {
        onApply(draft ? draft.format('YYYY-MM-DD') : '');
        confirm();
    };
    const reset = () => {
        setDraft(null);
        onApply('');
        clearFilters?.();
        confirm();
    };

    return (
        <div style={{ padding: 8, width: 240 }}>
            <DatePicker
                value={draft}
                onChange={setDraft}
                allowClear
                format="DD.MM.YYYY"
                style={{ width: '100%' }}
            />
            <Space style={{ marginTop: 8 }}>
                <Button type="primary" size="small" onClick={apply}>
                    Найти
                </Button>
                <Button size="small" onClick={reset}>
                    Сбросить
                </Button>
            </Space>
        </div>
    );
};
