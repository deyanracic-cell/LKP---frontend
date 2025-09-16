import { IUser } from 'types';

import { registrationApi } from '../api/registrartion/api';
import store from '../redux/store';
import api from './api';
import { AUTH_ME } from './endpoints';

export async function authMe() {
    const { messages, data, resultCode }: { messages: string; data: IUser; resultCode: number } =
        await api.fetch(AUTH_ME, undefined);

    if (data?.inn) {
        const result = await store.dispatch(
            registrationApi.endpoints.getPartnerInfoByInn.initiate(data.inn),
        );

        if ('error' in result) {
            throw result.error;
        }

        data.isSupplier = result?.data?.data?.isSupplier || false;

        return { data };
    }

    if (resultCode === 1) {
        throw messages && messages.length > 0 ? messages[0] : 'неизвестная ошибка';
    }
    return { data };
}
