import React, { ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { LoadingOutlined, SearchOutlined } from '@ant-design/icons';
import type { SelectProps } from 'antd';
import { Select, Spin } from 'antd';
import debounce from 'lodash/debounce';

import { useGetMerchandisersQuery } from '../../../../../api/merchandisers/api';
import { IMerchandiser } from '../../../../../api/merchandisers/types';

type Option = { label: ReactNode; value: string };

type MerchandisersSelectProps = Omit<
    SelectProps<string[], Option>,
    'options' | 'children' | 'mode' | 'labelInValue' | 'filterOption' | 'onSearch'
> & {
    supplierId: string;
};

const PAGE_SIZE = 10;

const toOption = (row: IMerchandiser): Option => ({
    value: row.guid,
    label: row.fio,
});

const uniqByValue = (arr: Option[]) => {
    const seen = new Set<string>();
    return arr.filter((o) => (seen.has(o.value) ? false : (seen.add(o.value), true)));
};

const renderMerchOption: NonNullable<SelectProps<string[], Option>['optionRender']> = (option) => (
    <div style={{ display: 'flex', alignItems: 'center' }}>{option.label}</div>
);

export const MerchandisersSelect = ({
    supplierId,
    value,
    onChange,
    placeholder = 'Выберите мерчандайзеров',
    allowClear = true,
    ...rest
}: MerchandisersSelectProps) => {
    const [start, setStart] = useState(0);
    const [options, setOptions] = useState<Option[]>([]);
    const [total, setTotal] = useState<number>(0);

    // поиск
    const [searchInput, setSearchInput] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const snapSavedRef = useRef(false);
    const snapOptionsRef = useRef<Option[]>([]);
    const snapTotalRef = useRef<number>(0);
    const snapNextStartRef = useRef<number>(0);

    // сброс при смене поставщика
    useEffect(() => {
        setStart(0);
        setOptions([]);
        setTotal(0);
        setSearchInput('');
        setSearchQuery('');
        snapSavedRef.current = false;
        snapOptionsRef.current = [];
        snapTotalRef.current = 0;
        snapNextStartRef.current = 0;
    }, [supplierId]);

    const { data, isFetching } = useGetMerchandisersQuery(
        {
            supplierId,
            size: PAGE_SIZE,
            start,
            filter: searchQuery ? JSON.stringify([{ id: 'fio', value: searchQuery }]) : undefined,
        },
        { skip: !supplierId },
    );

    useEffect(() => {
        if (!data) return;
        const pageOpts = (data.data ?? []).map(toOption);
        setTotal(data.total ?? 0);
        setOptions((prev) => (start === 0 ? pageOpts : uniqByValue([...prev, ...pageOpts])));
    }, [data, start]);

    const hasMore = useMemo(() => {
        if (total > 0) return options.length < total;
        return (data?.data?.length ?? 0) === PAGE_SIZE;
    }, [total, options.length, data]);

    const onPopupScroll = useCallback(
        (e: React.UIEvent<HTMLDivElement>) => {
            if (!supplierId || isFetching || !hasMore) return;
            const el = e.currentTarget;
            const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 64;
            if (nearBottom) setStart((prev) => prev + PAGE_SIZE);
        },
        [supplierId, isFetching, hasMore],
    );

    const debouncedSetQuery = useMemo(
        () =>
            debounce((q: string) => {
                setSearchQuery(q);
                setStart(0);
                setOptions([]);
                setTotal(0);
            }, 700),
        [],
    );

    useEffect(() => () => debouncedSetQuery.cancel(), [debouncedSetQuery]);

    const handleSearch = useCallback(
        (s: string) => {
            setSearchInput(s);
            const q = s.trim();

            if (q && !snapSavedRef.current) {
                snapSavedRef.current = true;
                snapOptionsRef.current = options;
                snapTotalRef.current = total;
                snapNextStartRef.current = options.length;
            }

            if (!q && snapSavedRef.current) {
                debouncedSetQuery.cancel();
                setSearchQuery('');
                setOptions(snapOptionsRef.current);
                setTotal(snapTotalRef.current);
                setStart(snapNextStartRef.current);
                snapSavedRef.current = false;
                return;
            }

            debouncedSetQuery(q);
        },
        [options, total, debouncedSetQuery],
    );

    return (
        <Select<string[], Option>
            mode="multiple"
            labelInValue={false}
            virtual={false}
            showSearch
            filterOption={false}
            autoClearSearchValue={false}
            searchValue={searchInput}
            onSearch={handleSearch}
            disabled={!supplierId || rest.disabled}
            placeholder={placeholder}
            value={value}
            onChange={(v) => onChange?.(v)}
            options={options} // ← Option[]
            onPopupScroll={onPopupScroll}
            notFoundContent={isFetching ? <Spin size="small" /> : 'Ничего не найдено'}
            allowClear={allowClear}
            optionRender={renderMerchOption}
            loading={isFetching}
            suffixIcon={
                isFetching ? (
                    <LoadingOutlined style={{ color: '#72a534' }} spin />
                ) : (
                    <SearchOutlined style={{ color: '#72a534' }} />
                )
            }
            {...rest}
        />
    );
};
