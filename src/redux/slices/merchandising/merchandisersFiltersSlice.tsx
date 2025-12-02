import { PayloadAction } from '@reduxjs/toolkit';
import { IAvailableStores } from 'types';

import { IMerchandisersSort, MerchandiserStatusEnum } from '../../../types/merchandisers';
import { buildSlice } from '../../buildSlice';

export interface IMerchandisersFiltersState {
    storesOptions: IAvailableStores[];
    checkedStores: string[];
    checkedStoresCount: number;
    maxCheckedStoresCount: number;

    checkedFormats: string[];

    checkedCities: string[];

    searchStr: string;

    sort: IMerchandisersSort[];

    isActive: boolean;

    isFiltersDetailOpened: boolean;
    statuses: MerchandiserStatusEnum[];
}

const initialState: IMerchandisersFiltersState = {
    storesOptions: [],
    checkedStores: [],
    checkedStoresCount: 0,
    maxCheckedStoresCount: 15,

    checkedFormats: [],

    checkedCities: [],

    searchStr: '',

    sort: [],

    isActive: true,

    isFiltersDetailOpened: false,
    statuses: [],
};

const merchandisersFiltersSlice = buildSlice({
    name: 'MerchandisersFilters',
    initialState,
    reducers: {
        // ===== магазины =====
        setStoresOptions(state, action: PayloadAction<IAvailableStores[]>) {
            state.storesOptions = action.payload;
        },
        setCheckedStores(state, action: PayloadAction<string[]>) {
            state.checkedStores = action.payload;
        },
        setCheckedStoresCount(state, action: PayloadAction<number>) {
            state.checkedStoresCount = action.payload;
        },

        // ===== форматы =====
        setCheckedFormats(state, action: PayloadAction<string[]>) {
            state.checkedFormats = action.payload;
        },

        // ===== города =====
        setCheckedCities(state, action: PayloadAction<string[]>) {
            state.checkedCities = action.payload;
        },

        // ===== поиск =====
        setSearchStr(state, action: PayloadAction<string>) {
            state.searchStr = action.payload;
        },

        // ===== сортировка =====
        setSort(state, action: PayloadAction<IMerchandisersSort[]>) {
            state.sort = action.payload;
        },

        setMerchandisersToolbarFiltersOpened(state, action: PayloadAction<boolean>) {
            state.isFiltersDetailOpened = action.payload;
        },
        setIsActive(state, action: PayloadAction<boolean>) {
            state.isActive = action.payload;
        },

        setStatuses(state, action: PayloadAction<MerchandiserStatusEnum[]>) {
            state.statuses = action.payload;
        },
    },
});

export const { reducer: merchandisersFiltersReducer, useActions: useMerchandisersFiltersActions } =
    merchandisersFiltersSlice;
