import { IRootState } from '../../redux/reducers/state';

export const getIsStoresInited = (state: IRootState): boolean =>
    Boolean(state.common.filterStores.length);

export const getStores = (state: IRootState) => state.common.filterStores;

export const getAvailableFormats = (state: IRootState) => state.common.availableFormats;

export const commonSelectors = (state: IRootState) => state.common;

export const merchandisingInstruction = (state: IRootState): string | undefined => {
    const value = state.common.instruction.merchandising;
    return value ?? undefined;
};
