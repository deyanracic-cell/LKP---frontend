/* eslint-disable */

import { IToken } from 'types';

const lsAccess_token = 'zG6zzcTZkKlecSRW';
const lsRefresh_token = 'q0WzG74wqX3jGVdz';
const lsExpires_in = 'hlQVGypN3cc7ZFop';
const tokenStorageName: string = 'smb_lkp_fBqaSaXy81OonoZ2';

const mapToken = () => {
    const map = new Map();

    map.set(lsAccess_token, 'accessToken');
    map.set(lsRefresh_token, 'refreshToken');
    map.set(lsExpires_in, 'expiresIn');
    map.set('accessToken', lsAccess_token);
    map.set('refreshToken', lsRefresh_token);
    map.set('expiresIn', lsExpires_in);

    return map;
};

const tokenFromStorage = (tokenData: string) => {
    const lsData = JSON.parse(tokenData);
    const map = mapToken();

    return {
        data: {
            accessToken: lsData.data[map.get('accessToken')],
            refreshToken: lsData.data[map.get('refreshToken')],
            expiresIn: lsData.data[map.get('expiresIn')],
        },
    };
};

export let lsToken = (): IToken => {
    const tokenData = localStorage.getItem(tokenStorageName);
    try {
        return tokenData
            ? tokenFromStorage(tokenData)
            : { data: { accessToken: null, refreshToken: null, expiresIn: 0 } };
    } catch (error) {
        return { data: { accessToken: null, refreshToken: null, expiresIn: 0 } };
    }
};

export let lsAccessToken = (): string | null => {
    const tokenData = lsToken();
    return tokenData.data.accessToken;
};

export let lsRefreshToken = (): string | null => {
    const tokenData = lsToken();
    return tokenData.data.refreshToken;
};

export const lsSaveToken = (token: IToken) => {
    const map = mapToken();

    localStorage.setItem(
        tokenStorageName,
        JSON.stringify({
            data: {
                [map.get('accessToken')]: token.data.accessToken,
                [map.get('refreshToken')]: token.data.refreshToken,
                [map.get('expiresIn')]: token.data.expiresIn,
            },
        }),
    );
};

export let lsDeleteToken = () => {
    localStorage.removeItem(tokenStorageName);
};
