/* eslint-disable */

import { IEndpoints } from 'types';
import { AUTH_ENDPOINTS } from 'modules/endpoints/auth';
import { COMMON_ENDPOINTS } from 'modules/endpoints/common';
import { INSTRUCTION_ENDPOINTS } from 'modules/endpoints/instruction';
export * from 'modules/endpoints/common';
export * from 'modules/endpoints/auth';
export * from 'modules/endpoints/instruction';

export const ENDPOINTS: IEndpoints = {
    ...COMMON_ENDPOINTS,
    ...AUTH_ENDPOINTS,
    ...INSTRUCTION_ENDPOINTS,
};
