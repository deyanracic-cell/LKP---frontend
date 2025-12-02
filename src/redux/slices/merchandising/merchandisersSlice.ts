import { PayloadAction } from '@reduxjs/toolkit';
import { IMerchandiser } from 'api/merchandisers/types';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';

import { buildSlice } from '../../buildSlice';

export interface IMerchandisersState {
    isLoading?: boolean;
    page: number;
    limit: number;
    totalPages?: number;
    merchandisers: IMerchandiser[];
    selectedMerchandiserGuid: string;
    isCreateMerchandiserModalOpened: boolean;
    isMerchandiserEditModalOpened: boolean;
}

const initialState: IMerchandisersState = {
    page: 0,
    limit: 30,
    merchandisers: [],
    selectedMerchandiserGuid: '',
    isCreateMerchandiserModalOpened: false,
    isMerchandiserEditModalOpened: false,
};

/**
 * работаем непосредсвенно с мерчандайзерами
 */
const merchandisersSlice = buildSlice({
    name: 'Merchandisers',
    initialState,
    reducers: {
        setPage(state, action: PayloadAction<number>) {
            state.page = action.payload;
        },
        setLimit(state, action: PayloadAction<number>) {
            state.limit = action.payload;
        },

        setCreateMerchandiserModalOpened(state, action: PayloadAction<boolean>) {
            state.isCreateMerchandiserModalOpened = action.payload;
        },
        setMerchandiserEditModalOpened(state, action: PayloadAction<boolean>) {
            state.isMerchandiserEditModalOpened = action.payload;
        },

        setSelectedMerchandiserGuid(state, action: PayloadAction<string>) {
            state.selectedMerchandiserGuid = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getMerchandisers.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getMerchandisers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.merchandisers = action.payload.data;
                state.totalPages = action.payload.total;
            })
            .addCase(getMerchandisers.rejected, (state) => {
                state.isLoading = false;
            });
    },
});

export const { reducer: merchandisersReducer, useActions: useMerchandisersActions } =
    merchandisersSlice;
