import { IToken } from 'types';

const ACCESS_TOKEN_KEY = 'zG6zzcTZkKlecSRW';
const REFRESH_TOKEN_KEY = 'q0WzG74wqX3jGVdz';
const EXPIRES_IN_KEY = 'hlQVGypN3cc7ZFop';
const TOKEN_STORAGE_NAME: string = 'smb_lkp_fBqaSaXy81OonoZ2';

const mapToken = () => {
    const map = new Map();

    map.set(ACCESS_TOKEN_KEY, 'accessToken');
    map.set(REFRESH_TOKEN_KEY, 'refreshToken');
    map.set(EXPIRES_IN_KEY, 'expiresIn');
    map.set('accessToken', ACCESS_TOKEN_KEY);
    map.set('refreshToken', REFRESH_TOKEN_KEY);
    map.set('expiresIn', EXPIRES_IN_KEY);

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

export const lsToken = (): IToken => {
    const tokenData = localStorage.getItem(TOKEN_STORAGE_NAME);
    try {
        return tokenData
            ? tokenFromStorage(tokenData)
            : { data: { accessToken: null, refreshToken: null, expiresIn: 0 } };
    } catch (error) {
        return { data: { accessToken: null, refreshToken: null, expiresIn: 0 } };
    }
};

export const lsAccessToken = (): string | null => {
    const tokenData = lsToken();
    return tokenData.data.accessToken;
};

export const lsRefreshToken = (): string | null => {
    const tokenData = lsToken();
    return tokenData.data.refreshToken;
};

export const lsSaveToken = (token: IToken) => {
    const map = mapToken();

    localStorage.setItem(
        TOKEN_STORAGE_NAME,
        JSON.stringify({
            data: {
                [map.get('accessToken')]: token.data.accessToken,
                [map.get('refreshToken')]: token.data.refreshToken,
                [map.get('expiresIn')]: token.data.expiresIn,
            },
        }),
    );
};

export const lsDeleteToken = () => {
    localStorage.removeItem(TOKEN_STORAGE_NAME);
};
