import React, { ComponentProps, useMemo } from 'react';
import { useSelector } from 'react-redux';

import { Modal, Radio, RadioChangeEvent, Typography } from 'antd';
import { useGetMerchandiserByGuidQuery } from 'api/merchandisers/api';
import { IRootState } from 'redux/reducers/state';
import { getMerchandisingAvailableStores } from 'selectors/merchandising/merchandising';
import { getMerchandisingScheduleDetailSelectors } from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';
import { IAvailableStores } from 'types';
import { concatMerchandiserNameParts } from 'utils/merchandising';

type AntdModalProps = ComponentProps<typeof Modal>;

type ScheduleStoreCellModalProps = AntdModalProps & {
    store: IAvailableStores['id'];
    onStoreChange: (value: IAvailableStores) => void;
    merchGuid: string;
    workingHourGuid: string;
};

export const ScheduleStoreCellModal = (props: ScheduleStoreCellModalProps) => {
    const { onStoreChange, store, merchGuid, workingHourGuid, ...modalProps } = props;

    const stores = useSelector(getMerchandisingAvailableStores);
    const { workingHours } = useSelector(getMerchandisingScheduleDetailSelectors);
    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);

    const {
        data: merchDetail,
        isLoading: isGetLoading,
        isFetching: isGetFetching,
    } = useGetMerchandiserByGuidQuery(
        { guid: merchGuid, supplierId },
        {
            skip: !modalProps.open || !supplierId,
        },
    );

    const merchStoreIds = useMemo(() => {
        return merchDetail?.stores || [];
    }, [merchDetail]);

    const occupiedByMerch = useMemo(() => {
        const set = new Set<string>();

        workingHours.ids.forEach((id) => {
            const wh = workingHours.entities[id];
            if (!wh) return;

            const sameMerch = String(wh.merchandiser || '') === String(merchGuid || '');
            const notSelf = String(wh.guid || '') !== String(workingHourGuid || '');
            const storeId = String(wh.store || '').trim();

            if (sameMerch && notSelf && storeId) {
                set.add(storeId);
            }
        });

        return set;
    }, [workingHours, merchGuid, workingHourGuid]);

    // строгая фильтрация: только магазины мерча; текущий выбранный показываем всегда
    const merchStoreIdSet = useMemo(() => new Set(merchStoreIds.map(String)), [merchStoreIds]);

    const filteredStores = useMemo(() => {
        const currentId = String(store);
        return stores.filter((s) => {
            const id = String(s.id);
            const isCurrent = id === currentId;
            const belongsToMerch = merchStoreIdSet.has(id);

            if (!belongsToMerch && !isCurrent) return false; // только магазины мерча + текущий
            if (!isCurrent && occupiedByMerch.has(id)) return false; // исключаем занятые в других строках

            return true;
        });
    }, [stores, merchStoreIdSet, occupiedByMerch, store]);

    const handleChange = (e: RadioChangeEvent) => {
        const foundStore = filteredStores.find((st) => String(st.id) === String(e.target.value));
        if (foundStore) {
            onStoreChange(foundStore);
        }
    };

    const options = filteredStores.map((s) => ({
        label: s.value,
        value: s.id,
    }));

    const merchName = useMemo(() => {
        if (!merchDetail) return '';
        const { surname, name, patronymic } = merchDetail;
        return concatMerchandiserNameParts({ surname, name, patronymic });
    }, [merchDetail]);

    const isFullyAssigned = useMemo(() => {
        if (merchStoreIds.length === 0) return false;
        const currentId = store;
        // если в filteredStores нет НИ ОДНОЙ опции, отличной от текущей — выбора нет
        return !filteredStores.some((s) => s.id !== currentId);
    }, [filteredStores, merchStoreIds, store]);

    return (
        <Modal className="modal" {...modalProps}>
            <div
                style={{
                    maxHeight: '500px',
                    overflow: 'auto',
                }}
            >
                {isGetLoading || isGetFetching ? (
                    <Typography.Text type="secondary">Загрузка магазинов…</Typography.Text>
                ) : merchStoreIds.length === 0 ? (
                    <Typography.Text type="secondary">
                        Нет доступных магазинов для {merchName || 'выбранного мерчандайзера'}.
                    </Typography.Text>
                ) : isFullyAssigned ? (
                    <Typography.Text type="secondary">
                        Сотрудник распределен по всем доступным для него магазинам — выбор
                        недоступен.
                    </Typography.Text>
                ) : (
                    <Radio.Group options={options} value={store} onChange={handleChange} />
                )}
            </div>
        </Modal>
    );
};
