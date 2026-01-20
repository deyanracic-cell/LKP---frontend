import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Checkbox, Flex, Input, message, Modal, Pagination, Spin, Typography } from 'antd';
import { merchandisersApi, useGetMerchandisersQuery } from 'api/merchandisers/api';
import { IMerchandiserDetail } from 'api/merchandisers/types';
import { useDebounce } from 'hooks';
import { ReactComponent as ModalCloseIcon } from 'icons/modal-close.svg';
import { IRootState } from 'redux/reducers/state';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising';
import { useAppDispatch } from 'redux/store';
import { getMerchandisingAvailableStores } from 'selectors/merchandising/merchandising';
import { workingHoursSelector } from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';
import { IMerchandisersFilter, MerchandiserStatusEnum } from 'types/merchandisers';
import { classNames } from 'utils/classNames/classNames';
import { generateGuid } from 'utils/generateGuid';
import { getStartFromPage } from 'utils/getStartFromPage';

import cls from './MerchandisersModal.module.scss';

interface MerchandisersModalProps {
    className?: string;
    visible?: boolean;
    onClose: () => void;
    addAllMerchandisers: () => void;
    isAddAllLoading?: boolean;
    isNewSchedulePage?: boolean;
}

const PAGE_SIZE = 30;

const MerchandisersModal = ({
    className,
    visible,
    onClose,
    addAllMerchandisers,
    isAddAllLoading,
    isNewSchedulePage,
}: MerchandisersModalProps) => {
    const dispatch = useAppDispatch();
    const { addWorkingHour } = useMerchandisingScheduleDetailPageActions();

    const [search, setSearch] = useState('');
    const debouncedSetSearch = useDebounce(setSearch, 300);

    const [currentPage, setCurrentPage] = useState(1);
    const [total, setTotal] = useState(0);

    // выбранные мерчи на этой модалке
    const [selectedGuids, setSelectedGuids] = useState<string[]>([]);

    // локальный кэш деталей мерчей (на время жизни модалки)
    const [merchDetailsMap, setMerchDetailsMap] = useState<Record<string, IMerchandiserDetail>>({});
    const [loadingByGuid, setLoadingByGuid] = useState<Record<string, boolean>>({});

    // выбранные магазины по мерчу
    const [selectedStoresByMerch, setSelectedStoresByMerch] = useState<Record<string, string[]>>(
        {},
    );

    // состояние модального окна подтверждения добавления всех
    const [isConfirmAddAllVisible, setIsConfirmAddAllVisible] = useState(false);

    const storesList = useSelector(getMerchandisingAvailableStores);
    const workingHours = useSelector(workingHoursSelector);

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const startPage = useMemo(() => getStartFromPage(currentPage, PAGE_SIZE), [currentPage]);

    const filter: string | undefined = useMemo(() => {
        const v = search.trim();
        const base: IMerchandisersFilter[] = [
            { id: 'status', value: [MerchandiserStatusEnum.UploadedToStores] },
        ];
        if (v) base.push({ id: 'fio', value: v });
        return JSON.stringify(base);
    }, [search]);

    const { data, isFetching } = useGetMerchandisersQuery(
        {
            start: startPage,
            size: PAGE_SIZE,
            filter,
            sort: JSON.stringify([{ id: 'fio', asc: 'true' }]),
            supplierId,
        },
        { skip: !supplierId || !visible },
    );

    useEffect(() => {
        setTotal(data?.total ?? 0);
    }, [data?.total]);

    // Карта уже занятых магазинов по мерчу в текущем графике
    const occupiedStoresByMerch = useMemo(() => {
        const map = new Map<string, Set<string>>();
        workingHours.forEach((wh) => {
            const merchGuid = String(wh.merchandiser || '');
            const storeId = String(wh.store || '').trim();
            if (!merchGuid || !storeId) return;
            if (!map.has(merchGuid)) map.set(merchGuid, new Set());
            map.get(merchGuid)!.add(storeId);
        });
        return map;
    }, [workingHours]);

    // утилита: разрешённые (включая не занятые) магазины для конкретного мерча
    const getEnabledStoreIdsForMerch = useCallback(
        (guid: string) => {
            const detail = merchDetailsMap[guid];
            if (!detail) return { filtered: [], enabledOnlyIds: [] as string[] };

            const availableForMerch = new Set(
                (Array.isArray(detail.stores) ? detail.stores : []).map((x) => String(x)),
            );
            const filtered = storesList.filter((s) => availableForMerch.has(String(s.id)));
            const disabledSet = occupiedStoresByMerch.get(guid) ?? new Set<string>();
            const enabledOnlyIds = filtered
                .map((s) => String(s.id))
                .filter((id) => !disabledSet.has(id));
            return { filtered, enabledOnlyIds };
        },
        [merchDetailsMap, storesList, occupiedStoresByMerch],
    );

    // глобальная проверка: все ли магазины выбраны у всех выбранных мерчей
    const isAllSelectedForAll = useMemo(() => {
        if (selectedGuids.length === 0) return false;
        return selectedGuids.every((guid) => {
            const { enabledOnlyIds } = getEnabledStoreIdsForMerch(guid);
            const selected = selectedStoresByMerch[guid] ?? [];
            return enabledOnlyIds.length > 0 && enabledOnlyIds.every((id) => selected.includes(id));
        });
    }, [selectedGuids, selectedStoresByMerch, getEnabledStoreIdsForMerch]);

    // загрузка детали (с защитой от повторных запросов)
    const loadMerchDetail = useCallback(
        async (guid: string) => {
            if (merchDetailsMap[guid] || loadingByGuid[guid]) return;
            setLoadingByGuid((prev) => ({ ...prev, [guid]: true }));
            try {
                const res = await dispatch(
                    merchandisersApi.endpoints.getMerchandiserByGuid.initiate(
                        { guid, supplierId },
                        { forceRefetch: false },
                    ),
                ).unwrap();
                const detail: IMerchandiserDetail = res;
                setMerchDetailsMap((prev) => ({ ...prev, [guid]: detail }));
                // инициализируем выбранные магазины пустым массивом
                setSelectedStoresByMerch((prev) => (guid in prev ? prev : { ...prev, [guid]: [] }));
            } catch {
                // проглатываем, визуально покажем спиннер/ничего
            } finally {
                setLoadingByGuid((prev) => ({ ...prev, [guid]: false }));
            }
        },
        [dispatch, supplierId, merchDetailsMap, loadingByGuid],
    );

    // переключение одного магазина у мерча
    const toggleStoreForMerch = useCallback((guid: string, storeId: string, checked: boolean) => {
        setSelectedStoresByMerch((prev) => {
            const list = prev[guid] ?? [];
            const next = checked ? [...list, storeId] : list.filter((id) => id !== storeId);
            return { ...prev, [guid]: next };
        });
    }, []);

    // выбрать/снять все магазины для одного мерча
    const toggleAllStoresForMerch = useCallback(
        (guid: string) => {
            const { enabledOnlyIds } = getEnabledStoreIdsForMerch(guid);
            const current = selectedStoresByMerch[guid] ?? [];
            const allChosen =
                enabledOnlyIds.length > 0 && enabledOnlyIds.every((id) => current.includes(id));
            setSelectedStoresByMerch((prev) => ({
                ...prev,
                [guid]: allChosen ? [] : enabledOnlyIds,
            }));
        },
        [getEnabledStoreIdsForMerch, selectedStoresByMerch],
    );

    // выбрать/снять все магазины у всех выбранных мерчей
    const toggleAllStoresForAll = useCallback(() => {
        const shouldSelect = !isAllSelectedForAll;
        setSelectedStoresByMerch((prev) => {
            const next: Record<string, string[]> = { ...prev };
            selectedGuids.forEach((guid) => {
                const { enabledOnlyIds } = getEnabledStoreIdsForMerch(guid);
                next[guid] = shouldSelect ? enabledOnlyIds : [];
            });
            return next;
        });
    }, [isAllSelectedForAll, selectedGuids, getEnabledStoreIdsForMerch]);

    const handleClose = useCallback(() => {
        // при закрытии — сбрасываем всё
        setSelectedGuids([]);
        setSelectedStoresByMerch({});
        setMerchDetailsMap({});

        setSearch(''); // было: debouncedSetSearch('')
        setCurrentPage(1);

        onClose();
    }, [onClose]);

    // Добавить выбранные магазины в график
    const addSelectedStoresToSchedule = useCallback(() => {
        const payload = selectedGuids.flatMap((guid) => {
            const detail = merchDetailsMap[guid];
            if (!detail) return [];
            const list = selectedStoresByMerch[guid] ?? [];
            if (list.length === 0) return [];

            const surname = detail.surname ?? '';
            const name = detail.name ?? '';
            const patronymic = detail.patronymic ?? '';
            const responsibleName = detail.responsibleName ?? '';
            const responsibleEmail = detail.responsibleEmail ?? '';
            const responsiblePhone = detail.responsiblePhone ?? '';

            return list.map((storeId) => ({
                guid: generateGuid(),
                merchandiser: guid,
                merchandiserName:
                    [surname, name, patronymic].filter(Boolean).join(' ') ||
                    // если тянем fio из детали (если есть)
                    (detail as unknown as { fio?: string }).fio ||
                    '',
                store: storeId,
                storeName: storesList.find((s) => String(s.id) === String(storeId))?.value || '',
                schedule: [],
                responsible: {
                    name: responsibleName,
                    email: responsibleEmail,
                    phone: responsiblePhone,
                },
            }));
        });

        if (payload.length === 0) {
            message.warning('Отметьте магазины для добавления в график');
            return;
        }

        addWorkingHour(payload);
        handleClose();
    }, [
        selectedGuids,
        addWorkingHour,
        handleClose,
        merchDetailsMap,
        selectedStoresByMerch,
        storesList,
    ]);

    // выбор чекбоксов на текущей странице + подгрузка деталей для новых true
    const handleGroupChange = useCallback(
        (values: Array<string | number>) => {
            const pageGuids = new Set((data?.data ?? []).map((m) => m.guid));
            const prev = new Set(selectedGuids);

            // выясняем, кто на этой странице стал выбранным новым
            const currentPageNewSelected = new Set<string>();
            values.forEach((v) => {
                const gid = String(v);
                if (pageGuids.has(gid) && !prev.has(gid)) currentPageNewSelected.add(gid);
            });

            // удаляем прежние с этой страницы
            Array.from(prev).forEach((gid) => {
                if (pageGuids.has(gid)) prev.delete(gid);
            });
            // добавляем отмеченные с этой страницы
            values.forEach((v) => prev.add(String(v)));

            const nextSelected = Array.from(prev);
            setSelectedGuids(nextSelected);

            // для новых — грузим детали
            currentPageNewSelected.forEach((gid) => {
                loadMerchDetail(gid);
            });
        },
        [data?.data, selectedGuids, loadMerchDetail],
    );

    const isLoading = useMemo(() => {
        return isFetching || isAddAllLoading;
    }, [isAddAllLoading, isFetching]);

    const tipText = isAddAllLoading ? (
        <>
            Процесс добавления всех мерчандайзеров в график может занимать некоторое время.
            <br />
            Пожалуйста, подождите...
        </>
    ) : (
        <>Загрузка списка мерчандайзеров…</>
    );

    const handleAddAllClick = useCallback(() => {
        if (isNewSchedulePage) {
            setIsConfirmAddAllVisible(true);
        } else {
            addAllMerchandisers();
        }
    }, [isNewSchedulePage, addAllMerchandisers]);

    const handleCancelConfirmAddAll = useCallback(() => {
        setIsConfirmAddAllVisible(false);
    }, []);

    const handleConfirmAddAll = useCallback(() => {
        setIsConfirmAddAllVisible(false);
        addAllMerchandisers();
    }, [addAllMerchandisers]);

    return (
        <Modal
            title="Добавить мерчандайзера"
            open={visible}
            onCancel={handleClose}
            footer={false}
            maskClosable={false}
            closeIcon={<ModalCloseIcon />}
            destroyOnHidden
            closable={!isAddAllLoading}
        >
            <Spin
                spinning={isFetching || isAddAllLoading}
                tip={tipText}
                wrapperClassName={cls.modalSpin}
            >
                <Flex
                    vertical
                    gap={20}
                    className={classNames(cls.MerchandisersModal, {}, [className])}
                >
                    <Input
                        className={cls.search}
                        placeholder="Введите фио"
                        onChange={(e) => debouncedSetSearch(e.target.value)}
                        allowClear
                    />

                    <Checkbox.Group
                        value={selectedGuids}
                        onChange={handleGroupChange}
                        className={cls.merchandisersList}
                        disabled={isFetching}
                    >
                        {(data?.data ?? []).map((item) => {
                            const { guid } = item;
                            const isSelected = selectedGuids.includes(guid);
                            const loading = !!loadingByGuid[guid];
                            const detail = merchDetailsMap[guid];

                            // доступные магазины и уже выбранные по этому мерчу
                            const { filtered, enabledOnlyIds } = getEnabledStoreIdsForMerch(guid);
                            const selectedForMerch = selectedStoresByMerch[guid] ?? [];

                            const merchAllSelected =
                                enabledOnlyIds.length > 0 &&
                                enabledOnlyIds.every((id) => selectedForMerch.includes(id));

                            const disabledSet =
                                occupiedStoresByMerch.get(guid) ?? new Set<string>();
                            const hasStores = detail ? filtered.length > 0 : true; // пока деталь не загружена — не знаем

                            return (
                                <div key={guid} className={cls.merchRow}>
                                    <Checkbox value={guid} className={cls.checkbox}>
                                        <strong>{item.fio}</strong>
                                    </Checkbox>

                                    {/* блок магазинов — показываем только если мерч выбран */}
                                    {isSelected && (
                                        <div className={cls.merchStoresBlock}>
                                            {loading && (
                                                <Flex align="center" gap={8}>
                                                    <Spin size="small" />
                                                    <Typography.Text type="secondary">
                                                        Загрузка магазинов…
                                                    </Typography.Text>
                                                </Flex>
                                            )}

                                            {!loading && detail && !hasStores && (
                                                <Typography.Text type="secondary">
                                                    У сотрудника нет магазинов — он не будет
                                                    добавлен в график.
                                                </Typography.Text>
                                            )}

                                            {!loading && detail && hasStores && (
                                                <div className={cls.stores}>
                                                    <Flex justify="space-between" align="center">
                                                        <Button
                                                            size="small"
                                                            type="link"
                                                            onClick={() =>
                                                                toggleAllStoresForMerch(guid)
                                                            }
                                                        >
                                                            {merchAllSelected
                                                                ? 'Снять все'
                                                                : 'Выбрать все'}
                                                        </Button>
                                                    </Flex>

                                                    <Checkbox.Group
                                                        value={selectedForMerch}
                                                        onChange={(vals) => {
                                                            const next = (
                                                                vals as Array<string | number>
                                                            ).map(String);
                                                            setSelectedStoresByMerch((prev) => ({
                                                                ...prev,
                                                                [guid]: next,
                                                            }));
                                                        }}
                                                        className={cls.storesGroup}
                                                    >
                                                        {filtered.map((s) => {
                                                            const id = String(s.id);
                                                            const isDisabled = disabledSet.has(id);
                                                            return (
                                                                <Checkbox
                                                                    key={id}
                                                                    value={id}
                                                                    disabled={isDisabled}
                                                                    onChange={(e) =>
                                                                        toggleStoreForMerch(
                                                                            guid,
                                                                            id,
                                                                            e.target.checked,
                                                                        )
                                                                    }
                                                                    className={cls.storeCheckbox}
                                                                >
                                                                    {s.value}
                                                                    {isDisabled && (
                                                                        <Typography.Text type="secondary">
                                                                            {' '}
                                                                            (уже в графике)
                                                                        </Typography.Text>
                                                                    )}
                                                                </Checkbox>
                                                            );
                                                        })}
                                                    </Checkbox.Group>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </Checkbox.Group>

                    {/* Глобальная кнопка выбрать/снять все магазины у всех выбранных мерчей */}
                    {selectedGuids.length > 0 && (
                        <Flex>
                            <Button onClick={toggleAllStoresForAll}>
                                {isAllSelectedForAll
                                    ? 'Снять все'
                                    : 'Выбрать все магазины выбранных сотрудников'}
                            </Button>
                        </Flex>
                    )}

                    <Pagination
                        current={currentPage}
                        pageSize={PAGE_SIZE}
                        total={total}
                        onChange={setCurrentPage}
                        showSizeChanger={false}
                        style={{ marginLeft: 'auto' }}
                    />

                    <Flex gap={8} justify="flex-end" style={{ marginTop: 'auto' }}>
                        <Button onClick={handleAddAllClick} disabled={isLoading}>
                            Добавить всех ({total})
                        </Button>
                        <Button
                            type="primary"
                            onClick={addSelectedStoresToSchedule}
                            disabled={isLoading || selectedGuids.length === 0}
                            loading={isLoading}
                        >
                            Добавить выбранных ({selectedGuids.length})
                        </Button>
                    </Flex>

                    <Modal
                        open={isConfirmAddAllVisible}
                        title='Автоматически будет создан документ графика в статусе "Создание". Продолжить?'
                        okText="Да, продолжить"
                        cancelText="Отмена"
                        onCancel={handleCancelConfirmAddAll}
                        onOk={handleConfirmAddAll}
                        confirmLoading={isAddAllLoading}
                        centered
                        okButtonProps={{ className: 'green completingApplication__update' }}
                    >
                        {isAddAllLoading ? (
                            <Flex align="center" justify="center" style={{ padding: '20px 0' }}>
                                <Spin
                                    tip={
                                        <>
                                            Процесс добавления всех мерчандайзеров в график может
                                            занимать некоторое время.
                                            <br />
                                            Пожалуйста, подождите...
                                        </>
                                    }
                                >
                                    <div style={{ padding: '50px' }} />
                                </Spin>
                            </Flex>
                        ) : null}
                    </Modal>
                </Flex>
            </Spin>
        </Modal>
    );
};

export default MerchandisersModal;
