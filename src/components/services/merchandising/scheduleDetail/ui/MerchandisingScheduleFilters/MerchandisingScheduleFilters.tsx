import React, { memo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Form } from 'antd';
import { FilterDropdownProps } from 'antd/es/table/interface';
import { getMerchandisingAvailableStores } from 'selectors/merchandising/merchandising';
import { classNames } from 'utils/classNames/classNames';

import { StoreSelect } from '../../../../../StoreSelect';
import { useMerchandisingScheduleFilters } from '../../hooks/useMerchandisingScheduleFilters';

import cls from './MerchandisingScheduleFilters.module.scss';

interface MerchandisingFiltersProps extends Partial<FilterDropdownProps> {
    className?: string;
}

export const MerchandisingScheduleFilters = memo((props: MerchandisingFiltersProps) => {
    const { className, confirm } = props;
    const stores = useSelector(getMerchandisingAvailableStores);

    const { checkedStores, form, setCheckedStores } = useMerchandisingScheduleFilters();
    const [draftStores, setDraftStores] = useState<string[]>(checkedStores);

    return (
        <Form
            labelCol={{ span: 5 }}
            layout="vertical"
            requiredMark
            className={classNames(cls.MerchandisingFilters, {}, [className])}
            form={form}
        >
            <Form.Item name="stores" label="" className={cls.stores}>
                <StoreSelect
                    options={stores}
                    value={checkedStores}
                    onChange={setDraftStores}
                    placement="topLeft"
                />
            </Form.Item>

            <Button
                className={classNames('green', {}, [cls.okBtn])}
                size="small"
                onClick={() => {
                    setCheckedStores(draftStores);
                    confirm?.();
                }}
            >
                OK
            </Button>
        </Form>
    );
});
