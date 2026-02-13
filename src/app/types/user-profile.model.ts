export interface UserProfileInterface {
    createdBy: string
    createdDate: string
    lastModifiedBy: string
    lastModifiedDate: string
    id: number
    employeeId: any
    tokenId: string
    login: string
    firstName: string
    lastName: string
    email: string
    title: any
    designation: any
    department: any
    countryCode: string
    institution: string
    recaptcha: any
    status: string
    mobileNumber: string
    shift: any
    activated: boolean
    userLock: string
    lockDate: any
    langKey: string
    language: any
    imageUrl: any
    resetDate: any
    groupId: any
    imported: string
    dniNumber: any
    importedDate: any
    receiveUpdates: string
    contactPermission: string
    comments: string
    city: any
    authorities: Authority[]
  }
   
  export interface Authority {
    name: string
  }

  export interface UserProfileResponseInterface {
    id: any
    statusCode: number
    message: string
    status: string
    count: number
    token: any
    errorKey: any
    data: UserProfileInterface
}