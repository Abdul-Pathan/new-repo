    export interface Authority {
        name: string;
    }

    export interface RegistrationResponsePayload {
        createdBy: string;
        createdDate: Date;
        lastModifiedBy: string;
        lastModifiedDate: Date;
        id: number;
        employeeId?: any;
        tokenId: string;
        login: string;
        firstName: string;
        lastName: string;
        email: string;
        title: string;
        designation?: any;
        department?: any;
        countryCode: string;
        institution: string;
        recaptcha?: any;
        status: string;
        mobileNumber: string;
        shift?: any;
        activated: boolean;
        userLock: string;
        lockDate?: any;
        langKey: string;
        language?: any;
        imageUrl?: any;
        resetDate?: any;
        groupId?: any;
        imported?: any;
        dniNumber: string;
        importedDate?: any;
        receiveUpdates: string;
        contactPermission: string;
        comments: string;
        city: string;
        authorities: Authority[];
    }

    export interface RegistrationResponseInterface{
        id?: any;
        statusCode: number;
        message: string;
        status: string;
        count: number;
        token?: any;
        errorKey?: any;
        data: RegistrationResponsePayload;
    }


    export interface RegistrationRequestInterface {
        firstName: string;
        lastName: string;
        email: string;
        tokenId: string;
        countryCode: string;
        institution: string;
        dniNumber?: any;
        password: string;
        shift: string;
        langKey: string;
        login: string;
        authorities: string[];
        mobileNumber: string;
        comments?: any;
        receiveUpdates: string;
        contactPermission: string;
        recaptcha: string;
        city?: any;
    }


