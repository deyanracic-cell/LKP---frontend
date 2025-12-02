import { useEffect, useState } from 'react';

import { Button, Input } from 'antd';
import { FilterDropdownProps } from 'antd/es/table/interface';

export const AuthorFilterDropdown = ({
    confirm,
    clearFilters,
    initialValue,
    onApply,
}: FilterDropdownProps & {
    initialValue: string;
    onApply: (val: string) => void;
}) => {
    const [draft, setDraft] = useState(initialValue ?? '');
    useEffect(() => setDraft(initialValue ?? ''), [initialValue]);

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
                placeholder="Введите автора"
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
