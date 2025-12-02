import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

import { FormInstance, message } from 'antd';
import { useMerchandisersFiltersActions } from 'redux/slices/merchandising';
import { getMerchandisersFiltersSelectors } from 'selectors/merchandising/merchandisersFiltersSelectors';
import {
    getAvailableFormatsIds,
    getMerchandisingAvailableFormats,
    getMerchandisingAvailableStores,
} from 'selectors/merchandising/merchandising';
import { IAvailableStores } from 'types';

/**
 * useMerchandisersFilters
 *
 * Хук управляет фильтрами (города/форматы) и выбором магазинов на странице мерчандайзеров.
 * Делает:
 *  - вычисляет доступные опции магазинов по активным фильтрам;
 *  - синхронизирует опции и выбор с Redux;
 *  - синхронизирует значения с AntD-формой;
 *  - показывает сообщение при попытке превысить лимит выбора.
 *
 * Важно: инициализация — когда не выбраны ни форматы, ни города,
 *         стартовый список  магазинов берётся по всем доступным магазинам
 *
 * @param form AntD FormInstance — форма, с которой нужно поддерживать синхронизацию полей.
 */
export const useMerchandisersFilters = (form: FormInstance) => {
    // ---- Справочники / исходные данные ----
    /** Полный справочник магазинов. */
    const allStores = useSelector(getMerchandisingAvailableStores);
    /** Доступные (разрешённые) форматы — используются для стартовой инициализации опций. */
    const formatsIds = useSelector(getAvailableFormatsIds);

    const formatOptions = useSelector(getMerchandisingAvailableFormats);

    // ---- Экшены Redux-слайса фильтров ----
    const {
        setCheckedStores,
        setCheckedFormats,
        setStoresOptions,
        setCheckedStoresCount,
        setCheckedCities,
        setIsActive,
    } = useMerchandisersFiltersActions();

    // ---- Состояние фильтров/выбора из Redux ----
    const {
        checkedFormats,
        checkedStores,
        maxCheckedStoresCount,
        storesOptions,
        checkedStoresCount,
        checkedCities,
        isActive,
    } = useSelector(getMerchandisersFiltersSelectors);

    /** Сообщение о достижении лимита выбора магазинов. */
    const storeTooltip = `Максимальное количество выбранных магазинов - ${maxCheckedStoresCount}`;

    /**
     * filteredStoresOptions — вычисление доступных опций магазинов.
     *
     * Алгоритм:
     *  1) Старт: если ни форматов, ни городов не выбрано — берём все магазины
     *  2) Если выбраны города — фильтруем по городам.
     *  3) Если выбраны форматы — фильтруем по форматам.
     *  4) Если выбраны города  и форматы — фильтруем сначала по городам затем по форматам.
     */
    const filteredStoresOptions: IAvailableStores[] = useMemo(() => {
        const base =
            !checkedFormats.length && !checkedCities.length
                ? allStores.filter((s) => formatsIds.includes(s.format.id))
                : allStores;

        // Фильтр по городам (если выбран хотя бы один)
        const byCities = checkedCities.length
            ? base.filter((s) => checkedCities.includes(s.city.id))
            : base;

        // Фильтр по форматам (если выбран хотя бы один)
        const byFormats = checkedFormats.length
            ? byCities.filter((s) => checkedFormats.includes(s.format.id))
            : byCities;

        return byFormats;
    }, [allStores, checkedFormats, checkedCities, formatsIds]);

    /**
     * Эффект: пробрасываем вычисленные опции магазинов в Redux.
     * Любое изменение фильтров/справочников → пересчёт filteredStoresOptions → запись в стор.
     */
    useEffect(() => {
        setStoresOptions(filteredStoresOptions);
    }, [filteredStoresOptions, setStoresOptions]);

    /**
     * Эффект: приводим выбранные магазины к пересечению с доступными опциями.
     *
     * Зачем:
     *  - Пользователь мог выбрать магазины до применения фильтров.
     *  - После сужения фильтров часть выбранных магазинов может стать недоступной.
     *  - Здесь мы удаляем такие магазины из выбора и синхронизируем форму.
     */
    useEffect(() => {
        const availableIds = new Set(filteredStoresOptions.map((s) => s.id));
        const nextSelected = checkedStores.filter((id) => availableIds.has(id));

        if (nextSelected.length !== checkedStores.length) {
            setCheckedStores(nextSelected);
            setCheckedStoresCount(nextSelected.length);
            form.setFieldsValue({ stores: nextSelected });
        }
    }, [filteredStoresOptions, checkedStores, form, setCheckedStores, setCheckedStoresCount]);

    /**
     * onFormatsChange — обработчик изменения выбранных форматов.
     * - Обновляет Redux (checkedFormats).
     * - Синхронизирует поле формы `formats`.
     * - Опции магазинов пересчитаются автоматически (через эффект по filteredStoresOptions).
     *
     * @param ids список выбранных formatId
     */
    const onFormatsChange = useCallback(
        (ids: string[]) => {
            setCheckedFormats(ids);
            form.setFieldsValue({ formats: ids });
        },
        [form, setCheckedFormats],
    );

    /**
     * onCityChange — обработчик изменения выбранных городов.
     * - Обновляет Redux (checkedCities).
     * - Синхронизирует поле формы `cities`.
     * - Опции магазинов пересчитаются автоматически (через эффект по filteredStoresOptions).
     *
     * @param ids список выбранных cityId
     */
    const onCityChange = useCallback(
        (ids: string[]) => {
            setCheckedCities(ids);
            form.setFieldsValue({ cities: ids });
        },
        [form, setCheckedCities],
    );

    /**
     * onStoreChange — обработчик выбора магазинов.
     * - Обновляет Redux (checkedStores и их количество).
     * - Синхронизирует поле формы `stores`.
     *
     * @param value список выбранных storeId
     */
    const onStoreChange = useCallback(
        (value: string[]) => {
            setCheckedStores(value);
            setCheckedStoresCount(value.length);
            form.setFieldsValue({ stores: value });
        },
        [form, setCheckedStores, setCheckedStoresCount],
    );

    /**
     * onStoreSelectClick — сообщение о достижении лимита при клике по опции магазина.
     * Используется совместно с логикой, которая предотвращает выбор сверх лимита в самом Select.
     */
    const onStoreSelectClick = useCallback(() => {
        if (checkedStoresCount === maxCheckedStoresCount) {
            message.error(storeTooltip);
        }
    }, [checkedStoresCount, maxCheckedStoresCount, storeTooltip]);

    return {
        /** Текущий список опций магазинов (после фильтрации). */
        storesOptions,
        /** Текущий список выбранных магазинов (ids). */
        checkedStores,
        /** Текущий список выбранных форматов (ids). */
        checkedFormats,
        /** Текущий список выбранных городов (ids). */
        checkedCities,

        formatOptions,

        /** Обработчик изменения выбранных магазинов. */
        onStoreChange,
        /** Обработчик клика по опции магазина (для сообщения о лимите). */
        onStoreSelectClick,
        /** Обработчик изменения выбранных форматов. */
        onFormatsChange,
        /** Обработчик изменения выбранных городов. */
        onCityChange,

        /** Максимально допустимое количество выбранных магазинов. */
        maxCheckedStoresCount,
        /** Текст сообщения при достижении лимита. */
        storeTooltip,

        /** Проброшенная форма AntD, синхронизируем поля `cities`, `formats`, `stores`. */
        form,

        isActive,
        setIsActive,
    };
};
