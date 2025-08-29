export interface ITokenData {
    accessToken: string | null;
    refreshToken: string | null;
    expiresIn: number;
}
export interface IToken {
    data: ITokenData;
}
