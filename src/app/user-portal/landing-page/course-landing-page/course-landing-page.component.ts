import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material';

import { Router, ActivatedRoute,   } from '@angular/router';
import { Location } from '@angular/common'
import { concatMap, map} from 'rxjs/operators';
import { HttpRequestState } from 'src/app/resources/app.customDataTypes';
import { environment } from 'src/environments/environment';
import { CourseInterface } from 'src/app/types/course.interface';
import { Subscription } from 'rxjs/internal/Subscription';
import { ScormService } from 'src/app/scorm_services/scorm.service';
import { ApiService } from 'src/app/services/api-service.service';
import { UserService } from 'src/app/services/userService';
import { HttpErrorResponse } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-course-landing-page',
  templateUrl: './course-landing-page.component.html',
  styleUrls: ['./course-landing-page.component.scss']
})
export class CourseLandingPageComponent implements OnInit {

  userCourse: any = null;

  languageName: any;

  userSessionId: string | number | null = '';
  data: any;
  myCourse: any;
  userObj: any;
  httpError: any;

  loadCoursesHttpStatus: HttpRequestState = 'not_initiated';
  userCourseStatus = [];
  launchCourseId: string;



  ngOnDestroy(){

  }



  isUserLoggedIn(){
  return true;
  }

  subscription: Subscription;

  constructor(
    private router: Router,
    private location:Location,
    private activatedRoute: ActivatedRoute,
    private snackBar: MatSnackBar,
    private scormService: ScormService,
    private apiService: ApiService,
    private userService: UserService,
    private translateService:TranslateService
    ) {}


  ngOnInit() {
    this.translateService.setDefaultLang("es");
    this.translateService.use("es");
    let courseId = this.activatedRoute.snapshot.paramMap.get('id')

    this.languageName = 'English';
    sessionStorage.setItem('SELECTEDLANGUAGE', JSON.stringify(this.languageName));
    this.scormService.setupAPI();

    const currentUser = this.userService.user();
    const COURSEID = sessionStorage.getItem('COURSEID');

    if(COURSEID) {
      this.launchCourseId = COURSEID;

    }

    this.loadUserCoursesByCountryCode(currentUser.userId, courseId);

    this.location.subscribe( (popStateEvent:any) => {
        if(popStateEvent.url.includes('/login')){
          let userObject = JSON.parse(sessionStorage.getItem('userObject'));

            if(userObject){
              // with about condition we are restriction multiple popups
              this.apiService.get(`logOut/${userObject.userId}`).subscribe(_ => { });
              const alertMessage = this.translateService.instant('session_expired_alert')
              alert(alertMessage);
              this.userService.removeSessionDetails();
            }

        }
      })

  }

  get isCourseActive(){
    return (this.userCourse.course.courseStatus === 'Active') ? true : false;
  }

  openViewer() {
    const authObject = this.userService.user();
    this.router.navigateByUrl(`/viewer/${authObject.id_token}/image1`);
  }

  loadUserCoursesByCountryCode(userId: number, courseId:string) {
    this.loadCoursesHttpStatus = 'in_progress';
    this.httpError = null;
    const getUserById$ =  this.apiService.get(`user/${userId}`).pipe(
      map(user => user.data)
    )

    const getUserCourcesByCountryCode$ = (countryCode) => this.apiService.get(`course/${courseId}?countryCode=${countryCode}`);

    getUserById$.pipe(
      map(user => this.userObj = user),
      concatMap((userObj: any) => getUserCourcesByCountryCode$(userObj.countryCode)),
    ).subscribe(
      (course: any) => {
        this.loadCoursesHttpStatus = 'completed';
        this.userCourse = course.data;
      }, (httpErrorResponse: HttpErrorResponse) => {
        this.loadCoursesHttpStatus = 'error';
        this.httpError = httpErrorResponse
        this.userCourse = null;
      });
  }


  getUserCourseStatus(userId: number): void {
    const url = `courseStatus/${userId}?countryCode`;

    this.apiService.get(url).subscribe(userCourseStatus => {
      if (userCourseStatus.data instanceof Array) {
        this.userCourseStatus = userCourseStatus.data;
      }}, _ => { });

  }

  checkCourseStatus(courseId): boolean {
    const currentCourse = this.userCourseStatus.find(course => course.courseId === courseId);

    if (currentCourse && currentCourse.status && currentCourse.status.toLowerCase().trim() === 'completed') {
      return true;
    }

    return false;
  }


  goToContent(languageToStartModule, modules) {
    localStorage.clear();
    localStorage.setItem('languageToStartModule', languageToStartModule.id);
    localStorage.setItem('selectedModules', JSON.stringify(modules));
    localStorage.setItem('selectedLanguage', JSON.stringify(languageToStartModule));
    this.router.navigate(['/user/launch-course']);

  }

  openSnackBar(message: string, action: string): void {
    this.snackBar.open(message, action, { duration: 4000 });
  }



  launchCourse(courseobj) {
    const course: CourseInterface = courseobj;
    sessionStorage.setItem('COURSEDATA', JSON.stringify({ course, batchId: environment.batchId }));
    this.languageName = JSON.parse(sessionStorage.getItem('SELECTEDLANGUAGE'));

    if (course.courseModule instanceof Array && course.courseModule.length > 0) {
        const notstarted = course.courseModule[0].moduleLanguage
        .filter(item => (item.language.languageName === this.languageName && item.moduleUrl !== null));

        if (notstarted instanceof Array && notstarted.length === 0) {
          alert('Module not present in selected language');
        } else {
          this.goToContent(notstarted[0], course.courseModule[0]);
        }
    } else {
      alert('Module not present');
    }

  }

}
