/* eslint-disable */

import { IRootState } from 'redux/reducers/state';

export const selectAuthState = (state: IRootState) => state.auth;
export const selectAccess_token = (state: IRootState) => state.auth.accessToken;
