/* eslint-disable */

import { IAvailableStores, ICommon, IInstruction, IOptions, IValue } from 'types';
import { CommonActionsType, COMMON_ACTIONS } from 'redux/actions';

const initialState: ICommon = {
    stores: [] as IValue[],
    segments: [] as IValue[],
    availableStores: [] as IAvailableStores[],
    availableCities: [] as IValue[],
    availableFormats: [] as IValue[],
    filterStores: [] as IAvailableStores[],
    checkStores: [] as IAvailableStores[],
    availableProducers: [] as IOptions[],
    availableWaresGroups: [] as IOptions[],
    availableTempModes: [] as IOptions[],
    instruction: {} as IInstruction,
    instructionList: [],
    loadingAvailableStores: false,
};

export type InitialStateType = typeof initialState;

export const commonReducer = (
    state = initialState,
    action: CommonActionsType,
): InitialStateType => {
    switch (action.type) {
        case COMMON_ACTIONS.LOAD_STORES:
            return {
                ...state,
                stores: action.payload,
            };
        case COMMON_ACTIONS.LOAD_SEGMENTS:
            return {
                ...state,
                segments: action.payload,
            };
        case COMMON_ACTIONS.LOADING_AVAILABLE_STORES:
            return {
                ...state,
                loadingAvailableStores: action.payload,
            };
        case COMMON_ACTIONS.LOAD_AVAILABLE_STORES:
            return {
                ...state,
                availableStores: action.payload,
            };
        case COMMON_ACTIONS.LOAD_CITIES:
            return {
                ...state,
                availableCities: action.payload,
            };
        case COMMON_ACTIONS.LOAD_FORMATS:
            return {
                ...state,
                availableFormats: action.payload,
            };
        case COMMON_ACTIONS.LOAD_FILTER_STORES:
            return {
                ...state,
                filterStores: action.payload,
            };
        case COMMON_ACTIONS.LOAD_CHECK_STORES:
            return {
                ...state,
                checkStores: action.payload,
            };
        case COMMON_ACTIONS.LOAD_AVAILABLE_PRODUCERS:
            return {
                ...state,
                availableProducers: action.payload,
            };
        case COMMON_ACTIONS.LOAD_AVAILABLE_WARES_GROUPS:
            return {
                ...state,
                availableWaresGroups: action.payload,
            };
        case COMMON_ACTIONS.LOAD_AVAILABLE_TEMP_MODES:
            return {
                ...state,
                availableTempModes: action.payload,
            };
        case COMMON_ACTIONS.LOAD_INSTRUCTIONS:
            return {
                ...state,
                instruction: action.payload,
            };
        case COMMON_ACTIONS.LOAD_INSTRUCTIONS_LIST:
            return {
                ...state,
                instructionList: action.payload,
            };
        default:
            return state;
    }
};
