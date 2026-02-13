export interface UserInterface {
  createdBy: string,
  createdDate: string,
  lastModifiedBy: string,
  lastModifiedDate: string,
  id: number,
  employeeId: number,
  tokenId: string,
  login: string,
  firstName: string,
  lastName: string,
  email: string,
  title: string,
  designation: string,
  department: string,
  countryCode:  number,
  institution: string,
  recaptcha: string,
  status: string,
  mobileNumber: number,
  shift: string,
  activated: boolean,
  userLock: string,
  lockDate: string,
  langKey: string,
  language: string,
  imageUrl: string,
  resetDate: string,
  groupId: string,
  imported: string,
  dniNumber: string,
  importedDate: string,
  receiveUpdates: string,
  contactPermission: string,
  comments: string,
  authorities: string[]
}


export interface ProfileResponseInterface {
  id : string,
  statusCode : number,
  message : string,
  status : string,
  count : number,
  token : string,
  errorKey : string,
  data: UserInterface
}


export interface CourseStatusInterface {
  courseId: number;
  courseName: string;
  status: string;
}


export interface CountryInterface{
  countryName: string;
  countryCode: string;
}


export interface CountryListResponseInterface {
  id?: any;
  statusCode: number;
  message: string;
  status: string;
  count: number;
  token?: any;
  errorKey?: any;
  data: Array<CountryInterface>;
}

export interface CustomHttpError{
  type: string;
  status: number;
  errorKey: string;
  message: string;
  heading: string;
};