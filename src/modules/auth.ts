import api from './api'
import { AUTH_ME } from './endpoints'

export async function authMe() {
    const { messages, data, resultCode } = (await api.fetch(
        AUTH_ME,
        undefined
    )) as any

    if (resultCode === 1) {
        throw messages && messages.length > 0
            ? messages[0]
            : 'неизвестная ошибка'
    }
    return { data }
}
