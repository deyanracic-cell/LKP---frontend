import { IUser } from "types"
import api from "./api"
import { AUTH_ME } from "./endpoints"

export async function authMe() {
    const {
        messages,
        data,
        resultCode,
    }: { messages: string; data: IUser; resultCode: number } = await api.fetch(
        AUTH_ME,
        undefined
    )

    if (resultCode === 1) {
        throw messages && messages.length > 0
            ? messages[0]
            : "неизвестная ошибка"
    }
    return { data }
}
