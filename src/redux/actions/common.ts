/* eslint-disable */

import { InferActionsTypes } from 'redux/store';
import {
    IAvailableStores,
    IInstruction,
    IInstructionApi,
    IOptions,
    ISupplier,
    IValue,
} from 'types';

export enum COMMON_ACTIONS {
    GET_STORES = 'LKP/COMMON/GET_STORES',
    LOAD_STORES = 'LKP/COMMON/LOAD_STORES',
    GET_SEGMENTS = 'LKP/COMMON/GET_SEGMENTS',
    LOAD_SEGMENTS = 'LKP/COMMON/LOAD_SEGMENTS',
    AVAILABLE_STORES = 'LKP/COMMON/AVAILABLE_STORES',
    LOAD_AVAILABLE_STORES = 'LKP/COMMON/LOAD_AVAILABLE_STORES',
    LOAD_FORMATS = 'LKP/COMMON/LOAD_FORMATS',
    LOAD_CITIES = 'LKP/COMMON/LOAD_CITIES',
    FILTER_STORES = 'LKP/COMMON/FILTER_STORES',
    LOAD_FILTER_STORES = 'LKP/COMMON/LOAD_FILTER_STORES',
    LOAD_CHECK_STORES = 'LKP/COMMON/LOAD_CHECK_STORES',

    AVAILABLE_PRODUCERS = 'LKP/COMMON/AVAILABLE_PRODUCERS',
    LOAD_AVAILABLE_PRODUCERS = 'LKP/COMMON/LOAD_AVAILABLE_PRODUCERS',
    AVAILABLE_WARES_GROUPS = 'LKP/COMMON/AVAILABLE_WARES_GROUPS',
    LOAD_AVAILABLE_WARES_GROUPS = 'LKP/COMMON/LOAD_AVAILABLE_WARES_GROUPS',

    AVAILABLE_TEMP_MODES = 'LKP/COMMON/AVAILABLE_TEMP_MODES',
    LOAD_AVAILABLE_TEMP_MODES = 'LKP/COMMON/LOAD_AVAILABLE_TEMP_MODES',

    GET_INSTRUCTIONS = 'LKP/COMMON/GET_INSTRUCTIONS',
    LOAD_INSTRUCTIONS = 'LKP/COMMON/LOAD_INSTRUCTIONS',
    LOAD_INSTRUCTIONS_LIST = 'LKP/COMMON/LOAD_INSTRUCTIONS_LIST',
    LOADING_AVAILABLE_STORES = 'LKP/COMMON/LOADING_AVAILABLE_STORES',
}

export const commonActions = {
    getStores: (payload?: any) =>
        ({
            type: COMMON_ACTIONS.GET_STORES,
            payload,
        }) as const,
    loadStores: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_STORES,
            payload,
        }) as const,
    getSegments: (payload?: any) =>
        ({
            type: COMMON_ACTIONS.GET_SEGMENTS,
            payload,
        }) as const,
    loadSegments: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_SEGMENTS,
            payload,
        }) as const,
    getAvailableStores: (payload: ISupplier) =>
        ({
            type: COMMON_ACTIONS.AVAILABLE_STORES,
            payload,
        }) as const,
    loadingAvailableStores: (payload: boolean) =>
        ({
            type: COMMON_ACTIONS.LOADING_AVAILABLE_STORES,
            payload,
        }) as const,
    loadAvailableStores: (payload: IAvailableStores[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_AVAILABLE_STORES,
            payload,
        }) as const,
    loadAvailableCities: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_CITIES,
            payload,
        }) as const,
    loadAvailableFormats: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_FORMATS,
            payload,
        }) as const,
    getFilterStores: (payload: any) =>
        ({
            type: COMMON_ACTIONS.FILTER_STORES,
            payload,
        }) as const,
    loadFilterStores: (payload: IAvailableStores[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_FILTER_STORES,
            payload,
        }) as const,
    loadCheckStores: (payload: IAvailableStores[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_CHECK_STORES,
            payload,
        }) as const,

    getAvailableProducers: (payload: ISupplier) =>
        ({
            type: COMMON_ACTIONS.AVAILABLE_PRODUCERS,
            payload,
        }) as const,
    loadAvailableProducers: (payload: IOptions[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_AVAILABLE_PRODUCERS,
            payload,
        }) as const,

    getAvailableWaresGroups: (payload: ISupplier) =>
        ({
            type: COMMON_ACTIONS.AVAILABLE_WARES_GROUPS,
            payload,
        }) as const,
    loadAvailableWaresGroups: (payload: IOptions[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_AVAILABLE_WARES_GROUPS,
            payload,
        }) as const,

    getAvailableTempModes: (payload: ISupplier) =>
        ({
            type: COMMON_ACTIONS.AVAILABLE_TEMP_MODES,
            payload,
        }) as const,
    loadAvailableTempModes: (payload: IOptions[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_AVAILABLE_TEMP_MODES,
            payload,
        }) as const,
    getInstructions: (payload?: any) =>
        ({
            type: COMMON_ACTIONS.GET_INSTRUCTIONS,
            payload,
        }) as const,
    loadInstructions: (payload: IInstruction) =>
        ({
            type: COMMON_ACTIONS.LOAD_INSTRUCTIONS,
            payload,
        }) as const,
    loadInstructionsList: (payload: IInstructionApi[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_INSTRUCTIONS_LIST,
            payload,
        }) as const,
};

export type CommonActionsType = InferActionsTypes<typeof commonActions>;
