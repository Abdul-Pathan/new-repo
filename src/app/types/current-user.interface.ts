 export interface CurrentUserInterface {
    tokenId: string
    userId: number
    employeeId: any
    login: string
    firstName: string
    lastName: string
    email: string
    address: any
    language: any
    mobileNumber: any
    id_token: string
    countryCode: string
    institution: string
    authorities: Authority[]
} 

export interface Authority {
    name: string
}



export interface LoginRequestPayload {
    tokenId: string
    password: string
    recaptcha: string
}