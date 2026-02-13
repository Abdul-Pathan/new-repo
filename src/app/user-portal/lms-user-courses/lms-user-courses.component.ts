import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { ScormService } from '../../scorm_services/scorm.service';
import { ErrorService } from '../../scorm_services/error.service';
import { UserService } from '../../services/userService';
import { ApiService } from '../../services/api-service.service';
import { concatMap, map } from 'rxjs/operators';
import { HttpRequestState } from 'src/app/resources/app.customDataTypes';
import { environment } from 'src/environments/environment';

import { CourseInterface } from 'src/app/types/course.interface';

import { Subscription } from 'rxjs/internal/Subscription';
import { CourseStatusInterface } from 'src/app/types/interfaces';
import { NgxUiLoaderService } from 'ngx-ui-loader';

@Component({
  selector: 'app-lms-user-courses',
  templateUrl: './lms-user-courses.component.html',
  styleUrls: ['./lms-user-courses.component.scss']
})

export class LmsUserCoursesComponent implements OnInit {
  userCourses: any = [];
  allCoursesStatus:CourseStatusInterface[] = [];

  languageName: any;
  userSessionId: string | number | null = '';
  data: any;
  myCourse: any;
  userObj: any;
  httpError: any;

  loadCoursesHttpStatus: HttpRequestState = 'not_initiated';
  launchCourseId :number = null;
  allowDonwloadCertificate: boolean = false;
  certificateDownloadState:HttpRequestState ="not_initiated";

  ngOnDestroy(){  }

  isUserLoggedIn(){
  return true;
  }

  subscription: Subscription;
  countryCode
  constructor(
    private router: Router,
    private location:Location,
    public ngxservice: NgxUiLoaderService,
    private errorService: ErrorService,
    private scormService: ScormService,
    private apiService: ApiService,
    private userService: UserService,
    private translateService:TranslateService,
    ) { }

  ngOnInit() {

    this.translateService.setDefaultLang('es');
    this.languageName = 'English';
    sessionStorage.setItem('SELECTEDLANGUAGE', JSON.stringify(this.languageName));
    this.scormService.setupAPI();
    this.countryCode = JSON.parse(sessionStorage.getItem('countryCode'));

    const COURSEID = sessionStorage.getItem('COURSEID');

    if(COURSEID) {
      this.launchCourseId = Number(COURSEID);
    }



    this.location.subscribe( (popStateEvent:any) => {
        if(popStateEvent.url.includes('/login')){
          let userObject = JSON.parse(sessionStorage.getItem('userObject'));

            if(userObject){
              // with above condition we are restriction multiple popups
              this.apiService.get(`logOut/${userObject.userId}`).subscribe(_ => { });
              const alertMessage = this.translateService.instant('session_expired_alert')
              alert(alertMessage);
              this.userService.removeSessionDetails();
            }

        }
      })

  }
  ngAfterContentInit(){
    const currentUser = this.userService.user();
    this.loadUserCoursesByCountryCode(currentUser.userId);
  }
  openViewer() {
    const authObject = this.userService.user();
    this.router.navigateByUrl(`/viewer/${authObject.id_token}/image1`);
  }

  loadUserCoursesByCountryCode(userId: number) {
    this.loadCoursesHttpStatus = 'in_progress';
    this.httpError = null;
    const getUserById$ = this.apiService.get(`user/${userId}`);
    const getUserCourcesByCountryCode$ = ( countryCode) => this.apiService.get(`course?countryCode=${countryCode}`);
console.log("getUserById",getUserById$)
console.log("getUserCourcesByCountryCode",getUserCourcesByCountryCode$)

    getUserById$.pipe(
      map(user => this.userObj = user),


      concatMap((courses: any) => getUserCourcesByCountryCode$( courses.data.countryCode)),
    ).subscribe(
      (courses: any) => {
        console.log("getUserById",this.userObj),
        this.loadCoursesHttpStatus = 'completed';
        console.log("courses",courses)
        if(courses.data instanceof Array){
              let courseList: any[] = courses.data;
              const sorter = (sortBy) => (a, b) => a[sortBy].toLowerCase().trim() > b[sortBy].toLowerCase().trim() ? 1 : -1;
              this.userCourses = courseList.sort(sorter('courseName'));
        }

        this.getUserCourseStatus(userId);

      }, (error: any) => {
        this.loadCoursesHttpStatus = 'error';
        if (error.error.status === 404) {
          this.userCourses = [];
          this.httpError.status = 404;
        } else {
          this.httpError = error;
        }

        this.errorService.errorHandle(error);

      });
  }

  canDownloadCertificates() {
    const coursesByCountry: any[] = this.userCourses;
    const countryCourseCount: number = coursesByCountry.length;
    const allUserCourses: any[] = this.allCoursesStatus;
    const allCourseCount: number = this.allCoursesStatus.length;
    let filterd_course: CourseStatusInterface[] = []

    if (allCourseCount > 0 && countryCourseCount > 0) {
      for (let i = 0; i < countryCourseCount; i++) {
        const courseId = coursesByCountry[i].id;
        for (let j = 0; j < allCourseCount; j++) {
          if (Number(allUserCourses[j].courseId) === Number(courseId)) {
            filterd_course.push(allUserCourses[j])
          }
        }
      }
    }

    if (filterd_course.length > 0) {
      for (let i = 0; i < filterd_course.length; i++) {
        if (String(filterd_course[i].status).toLowerCase() !== 'passed' && String(filterd_course[i].status).toLowerCase() !== 'completed') {
          this.allowDonwloadCertificate = false;
          return;
        }
      }
      this.allowDonwloadCertificate = true;
    } else {
      this.allowDonwloadCertificate = false;
    }
  }

  getUserCourseStatus(userId: number): void {
    const url = `courseStatus/${userId}?countryCode=${this.countryCode}`;
    setTimeout(()=>{
      this.apiService.get(url).subscribe(userCourseStatus => {
        if (userCourseStatus.data instanceof Array) {
          this.allCoursesStatus = userCourseStatus.data;
          this.canDownloadCertificates();
        }}, _=> { });
    },200
    )
  }

  checkCourseStatus(courseId:number): boolean {
    const currentCourse = this.allCoursesStatus.find(course => Number(course.courseId) === Number(courseId));

    if (currentCourse && currentCourse.hasOwnProperty('status')) {
       switch(currentCourse.status.toLowerCase().trim()){
         case 'completed':  return true;
         case 'passed': return true;
         default : return false;
       }
    }
    return false;
  }


  downloadCompletionCertificate(){
    this.certificateDownloadState = 'in_progress'
    this.apiService.downloadCompletionCertificatePDF().subscribe((data: any) => {
      this.certificateDownloadState = 'completed'
      const downloadURL = window.URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = downloadURL;
      link.download = 'certificate.pdf';
      link.click();
    }, error => {
      this.certificateDownloadState = 'error'
      if (error.status === 400) {
        alert(this.translateService.instant('certificate_warning'));
      }else{
        const errorMsg = this.translateService.instant('certificate_download_error');
        alert(errorMsg);
      }
    });
  }

  goToContent(languageToStartModule, modules) {
    localStorage.clear();
    localStorage.setItem('languageToStartModule', languageToStartModule.id);
    localStorage.setItem('selectedModules', JSON.stringify(modules));
    localStorage.setItem('selectedLanguage', JSON.stringify(languageToStartModule));
    this.router.navigate(['/user/launch-course']);
  }



  launchCourse(courseobj:CourseInterface) {

    const course: CourseInterface = courseobj;
    this.launchCourseId = Number(course.id);
    console.log(course);
    sessionStorage.setItem('COURSEDATA', JSON.stringify({ course, batchId: environment.batchId }));
    this.languageName = JSON.parse(sessionStorage.getItem('SELECTEDLANGUAGE'));

    if (course.courseModule instanceof Array && course.courseModule.length > 0) {
        const notstarted = course.courseModule[0].moduleLanguage
        .filter(item => (item.language.languageName === this.languageName && item.moduleUrl !== null));

        if (notstarted instanceof Array && notstarted.length === 0) {
          alert( this.translateService.instant('no_language_module') );
        } else {
          this.goToContent(notstarted[0], course.courseModule[0]);
        }

    } else {
      alert( this.translateService.instant('module_not_present') );
    }
    sessionStorage.removeItem("finalscore");
  }



}
