import React from 'react';

import { Button, Input } from 'antd';
import type { FilterDropdownProps } from 'antd/es/table/interface';

export const NumberFilterDropdown = ({
    confirm,
    clearFilters,
    initialValue,
    onApply,
}: FilterDropdownProps & {
    initialValue: string;
    onApply: (val: string) => void;
}) => {
    const [draft, setDraft] = React.useState(initialValue ?? '');
    React.useEffect(() => setDraft(initialValue ?? ''), [initialValue]);

    const apply = () => {
        onApply(draft);
        confirm();
    };
    const reset = () => {
        setDraft('');
        onApply('');
        clearFilters?.();
        confirm();
    };

    return (
        <div style={{ padding: 8, width: 240 }}>
            <Input
                placeholder="Введите номер"
                allowClear
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onPressEnter={apply}
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <Button type="primary" size="small" onClick={apply}>
                    Найти
                </Button>
                <Button size="small" onClick={reset}>
                    Сбросить
                </Button>
            </div>
        </div>
    );
};
