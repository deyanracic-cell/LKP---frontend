import { useEffect, useState } from 'react';

import { Button, Checkbox, Space } from 'antd';
import { FilterDropdownProps } from 'antd/es/table/interface';
import { IScheduleStatusEnum } from 'types/merchandisingSchedule';

type CheckboxValueType = string | number | boolean;
export const StatusFilterDropdown = ({
    confirm,
    clearFilters,
    allStatuses,
    labels,
    initialValue,
    onApply,
}: FilterDropdownProps & {
    allStatuses: IScheduleStatusEnum[];
    labels: Record<IScheduleStatusEnum, string>;
    initialValue: IScheduleStatusEnum[];
    onApply: (vals: IScheduleStatusEnum[]) => void;
}) => {
    const [draft, setDraft] = useState<IScheduleStatusEnum[]>(initialValue ?? []);
    useEffect(() => setDraft(initialValue ?? []), [initialValue]);

    const apply = () => {
        onApply(draft);
        confirm();
    };
    const reset = () => {
        setDraft([]);
        onApply([]);
        clearFilters?.();
        confirm();
    };

    return (
        <div style={{ padding: 8, width: 260 }}>
            <Checkbox.Group
                value={draft}
                onChange={(vals: CheckboxValueType[]) => setDraft(vals as IScheduleStatusEnum[])}
                style={{ display: 'grid', gap: 6 }}
            >
                {allStatuses.map((s) => (
                    <Checkbox key={s} value={s}>
                        {labels[s]}
                    </Checkbox>
                ))}
            </Checkbox.Group>
            <Space style={{ marginTop: 10 }}>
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
