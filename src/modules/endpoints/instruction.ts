import { API_VERSION } from './base';

export const INSTRUCTION = `${API_VERSION}/instructions`;

export const INSTRUCTION_ENDPOINTS = {
    [INSTRUCTION]: {
        uri: INSTRUCTION,
        method: 'GET',
        parameters: [],
    },
};
