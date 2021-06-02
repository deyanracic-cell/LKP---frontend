export interface IToken {
    data: {
        access_token: string | null
        refresh_token: string | null
        expires_in: number  
    }  
}