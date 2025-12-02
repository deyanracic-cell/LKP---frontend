import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { Form } from 'antd';
import { Dayjs } from 'dayjs';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising/merchandisingScheduleDetailPageSlice';
import {
    getFilteredStoreIds,
    getMerchandisingScheduleDetailSelectors,
} from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';

export const useMerchandisingScheduleFilters = () => {
    const [form] = Form.useForm();

    const storesIds = useSelector(getFilteredStoreIds);

    const { setCheckedStores, setPeriod } = useMerchandisingScheduleDetailPageActions();

    const { checkedStores, period } = useSelector(getMerchandisingScheduleDetailSelectors);

    const setSelectedStores = useCallback(
        (selectedStores: string[]) => {
            form.setFieldsValue({ stores: selectedStores });
            setCheckedStores(selectedStores);
        },
        [form, setCheckedStores],
    );

    const onStoreChange = useCallback(
        (value: string[]) => {
            if (value.includes('all')) {
                setSelectedStores(storesIds);
            } else {
                setCheckedStores(value);
            }
        },
        [setCheckedStores, setSelectedStores, storesIds],
    );

    const onPeriodChange = useCallback(
        // dateString: string[]
        (date: [Dayjs | null, Dayjs | null] | null) => {
            if (date) {
                setPeriod([date[0], date[1]]);
            }
        },
        [setPeriod],
    );

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const periodValue: [Dayjs | null, Dayjs | null] | null =
        period && period.length === 2 ? [period[0], period[1]] : null;

    useEffect(() => {
        form.setFieldsValue({ period: periodValue });
    }, [form, periodValue]);

    return {
        onStoreChange,
        form,
        checkedStores,
        onPeriodChange,
        period: periodValue,
        setCheckedStores,
    };
};
