export interface IToken {
    data: {
        accessToken: string | null
        refreshToken: string | null
        expiresIn: number  
    }  
}