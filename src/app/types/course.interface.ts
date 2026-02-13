export interface CourseInterface {
    assessmentStatus: string;
    category: {
        categoryName: string;
        createdBy: string;
        createdDate: string;
        id: number
        lastModifiedBy: string;
        lastModifiedDate: string;

    };
    countryCode: string;
    courseDescription: null | string;
    courseImageUrl: string;
    courseInstructor: null | string;
    courseModule: [{
        createdBy: string;
        createdDate: string;
        duration: null
        id: 50
        isFileUpload: boolean
        isIntroduction: boolean
        lastModifiedBy: string;
        lastModifiedDate: string;
        moduleDescription: null | string;
        moduleImageUrl: null | string
        moduleLanguage: [{
            fileName: null | string;
            id: number
            isIntroduction: boolean
            language: {
                createdBy: null | string;
                createdDate: null | string;
                languageId: number
                languageName: null | string;
                lastModifiedBy: null | string;
                lastModifiedDate: null | string;
            }
            moduleUrl: null | string;
            uniqueName: null | string |number
        }]
        moduleName: null | string;
        multipleAttemptCount: null
        originalFilePath: null | string;
        passingScore: null | string | number;
        score: null | string | number;
        sequence: number
        status: 'NT' | 'C' | 'I';
        totalScore: null | string | number;
        uniqueName: null | string | number;
    }];
    courseName: null | string;
    courseStatus: null | string;
    courseType: null | string;
    createdBy: null | string;
    createdDate: null | string;
    duration: null | string | number;
    grade: null | string;
    id: null | string | number;
    isIntroduction: boolean;
    isPaid: null | string | number;
    isSequence: boolean;
    language: null | string;
    lastModifiedBy: null | string;
    lastModifiedDate: null | string;
    moduleCount: null | string | number;
    multipleAttemptCount: null | string;
    originalFilePath: null | string | number;
    passingScore: null | number;
    searchKeyword: null | string;
    totalScore: null | string | number;
    trainingType: null | string;
    uniqueName: null | string | number;
    validity: null | string;
    status?: string | null; // not receiving from backend
    trackLang?: string | null; // not receiving from backend
}



