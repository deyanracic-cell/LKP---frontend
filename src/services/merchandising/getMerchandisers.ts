import { createAsyncThunk } from '@reduxjs/toolkit';
import { getMerchandisersQuery } from 'api/merchandisers/api';
import { IMerchandisersResponse } from 'api/merchandisers/types';
import { ThunkConfig } from 'redux/store';
import { getMerchandisersFiltersSelectors } from 'selectors/merchandising/merchandisersFiltersSelectors';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { IMerchandisersFilter } from 'types/merchandisers';
import { getStartFromPage } from 'utils/getStartFromPage';

export const getMerchandisers = createAsyncThunk<
    IMerchandisersResponse,
    {
        supplierId: string;
    },
    ThunkConfig<string>
>('merchandisers/getMerchandisers', async ({ supplierId }, thunkApi) => {
    const { rejectWithValue, dispatch, getState } = thunkApi;

    const { page, limit: size } = getMerchandisersSelectors(getState());

    const { searchStr, checkedStores, sort, checkedFormats, checkedCities, statuses } =
        getMerchandisersFiltersSelectors(getState());

    // если выбраны города и/или форматы и не выбраны магазины - отправляем города/форматы
    // если выбраны форматы и/или города и выбраны магазины - отправляем магазины

    const filter: IMerchandisersFilter[] = [];

    // ФИО
    if (searchStr?.trim()) {
        filter.push({ id: 'fio', value: searchStr.trim() });
    }

    // Магазины (если есть хоть один)
    if (checkedStores.length > 0) {
        filter.push({ id: 'store', value: checkedStores });
    } else {
        // Форматы (только когда магазинов нет)
        if (checkedFormats.length > 0) {
            filter.push({ id: 'format', value: checkedFormats });
        }
        // Города (только когда магазинов нет)
        if (checkedCities.length > 0) {
            filter.push({ id: 'city', value: checkedCities });
        }
    }

    // Статусы
    if (statuses.length > 0) {
        filter.push({ id: 'status', value: statuses });
    }

    try {
        const response = await dispatch(
            getMerchandisersQuery(
                {
                    start: getStartFromPage(page, size),
                    size,
                    filter: filter.length ? JSON.stringify(filter) : undefined,
                    sort: sort.length ? JSON.stringify(sort) : undefined,
                    supplierId,
                },
                // ставим forceRefetch, чтобы после создания получить новый список мерчей
                { forceRefetch: true },
            ),
        ).unwrap();

        return response;
    } catch (e) {
        return rejectWithValue('Ошибка при получении списка мерчандайзеров');
    }
});
