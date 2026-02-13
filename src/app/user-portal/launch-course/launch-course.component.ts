

import { Component, OnInit, OnDestroy } from '@angular/core';
import { MatSnackBar } from '@angular/material';
import { ErrorService } from 'src/app/scorm_services/error.service';
import { ScormService } from 'src/app/scorm_services/scorm.service';
import { UserService } from 'src/app/services/userService';
import { ApiService } from 'src/app/services/api-service.service';
import { ScormWindowService } from 'src/app/services/scorm.window.service';
import {Location, LocationStrategy, PathLocationStrategy} from '@angular/common';
import { CanComponentDeactivate } from './launch-course.deactivate.gaurd';
import { HttpRequestState } from 'src/app/resources/app.customDataTypes';
import { Subscription } from 'rxjs/internal/Subscription';
import { CurrentUserInterface } from 'src/app/types/current-user.interface';
import { TranslateService } from '@ngx-translate/core';
import { SessionTrackingService } from 'src/app/services/session-tracking-service';
import { interval } from 'rxjs/internal/observable/interval';
// import { NgxUiLoaderService } from 'ngx-ui-loader';

@Component({
  selector: 'app-launch-course',
  templateUrl: './launch-course.component.html',
  styleUrls: ['./launch-course.component.css'],
  providers: [Location,
    {provide: LocationStrategy, useClass: PathLocationStrategy}
  ],
})
export class LaunchCourseComponent implements OnInit , OnDestroy, CanComponentDeactivate {
  userCourses: any = [];
  loadCoursesHttpStatus: HttpRequestState = 'not_initiated';
  USERDATA: CurrentUserInterface;
  userSessionId: any;
  data: any;
  myCourse: any;
  launchmoduleName: any;
  viewer: any;
  COURSEDATA: any = null;

  myModule: any;
  userCourseModules: any = [];
  lauchedCoursename: any;
  lauchedCourse: any;
  lmsFinisheEventSubscription: Subscription;
  keepAuthSessionActiveSubscription: Subscription;
  score: string;
  finalscore: string;

  constructor(
    private snackBar: MatSnackBar,
    private errorService: ErrorService,
    private scormService: ScormService,
    private apiService: ApiService,
    private userService: UserService,
    private scormWindowService: ScormWindowService,
    private location: Location,
    private translateService:TranslateService,
    private sessionTrackingService : SessionTrackingService
    // public ngxService: NgxUiLoaderService
  ) { }



  ngOnInit():void {
    this.translateService.setDefaultLang('es');
    // browser back button event listener
    this.location.subscribe((_: PopStateEvent) => {
    });

    this.USERDATA = this.userService.user();
    this.COURSEDATA = JSON.parse(sessionStorage.getItem('COURSEDATA'));
    this.scormService.setupAPI();
    const modules = JSON.parse(localStorage.getItem('selectedModules'));
    const languageToStartModule = JSON.parse(localStorage.getItem('selectedLanguage'));
    this.launchmoduleName = modules.moduleName;
    this.goToContent(languageToStartModule);
    this.getAllLanguageModule();

    this.keepAuthSessionActiveSubscription =  this.keepSessionActive();
     this.lmsFinisheEventSubscription =  this.scormService.lmsFinisheEvent$.subscribe( value => {
      if (value) {
        this.backCourses();
      }
    });
    this.score = localStorage.getItem('cmi.core.score.raw');
    this.finalscore = sessionStorage.getItem('finalscore');

  }
  ngDoCheck():void {
    this.score = localStorage.getItem('cmi.core.score.raw');
    console.log("this is user score", this.score )
    this.finalscore = sessionStorage.getItem('finalscore');
    console.log("this is user finalscore", this.finalscore )
  }

  keepSessionActive(){
    return interval(5000).subscribe(_=> {
              this.sessionTrackingService.setIdeal(false);
            })
  }

  ngOnDestroy(): void {
    localStorage.clear();
    sessionStorage.removeItem('COURSEDATA');
    sessionStorage.removeItem('SELECTEDLANGUAGE');
    window.close();
    this.keepAuthSessionActiveSubscription.unsubscribe();
    this.lmsFinisheEventSubscription.unsubscribe();
  }

  getAllLanguageModule():void {
    const param = 'course/' + this.COURSEDATA.course.id;
    this.apiService.get(param).subscribe(
      (result: any) => {
        this.userCourseModules = result.data.courseModules;
        this.userCourseModules = this.userCourseModules.filter(item => item != null);

        if (this.userCourseModules.length === 0) {
          this.openSnackBar('User course Module not found.', 'OK');
        }
      }, error => {
        this.errorService.errorHandle(error);
      });
  }


  isCourseLaunched():boolean {
    return this.scormWindowService.isCourseWindowOpen();
  }

  goToContent(languageToStartModule):void {
    this.myModule = languageToStartModule;
    const batchId = this.COURSEDATA.batchId ? this.COURSEDATA.batchId : '';

    const userCourseParam = 'userCourseId?userId=' + this.USERDATA.userId + '&courseId=' + this.COURSEDATA.course.id + '&batchId=' + batchId;

    this.loadCoursesHttpStatus = 'in_progress';

    this.apiService.get(userCourseParam).subscribe((result: any) => {
      this.lauchedCourse = result.data.course;
      this.loadCoursesHttpStatus = 'completed';


      if (result.data.status === 'Not Started') {
        localStorage.setItem('userCourseId', result.data.id);
        localStorage.setItem('cmi.core.lesson_mode', 'browse');
        localStorage.setItem('cmi.core.lesson_status', 'Started');
        localStorage.setItem('cmi.suspend_data', '');
        this.viewer = this.scormWindowService.open(this.myModule.moduleUrl);

      } else {

        localStorage.setItem('userCourseId', result.data.id);

        const intCount = result.data.intractionCount + 1;
        localStorage.setItem('cmi.interactions._count', intCount.toString());


        let objCount = result.data.objectiveCount;
        // null check
        if (!objCount) {
          objCount = 0;
        }
        objCount = Number(objCount) + 1;
        localStorage.setItem('cmi.objectives._count', objCount.toString());

        if (result.data.userCourseSessionId !== null && result.data.userCourseSessionId !== '') {

          localStorage.setItem('userCourseSessionId', result.data.userCourseSessionId);
          console.log('score fromAPI' , result.data.userCourseSessionId);



          const courseTrackParam = 'userCourse/' + result.data.id + '/tracking/' + result.data.userCourseSessionId + '?mode=single';

          this.loadCoursesHttpStatus = 'in_progress';



          this.apiService.get(courseTrackParam).subscribe(
            (item: any) => {
              this.loadCoursesHttpStatus = 'completed';

              const scormData = item.data.scormData;
              console.log('score fromAPI' , item.data.score);
              localStorage.setItem('finalscore', item.data.score);
              if (scormData === '') {
              } else {
                const scormDatas = JSON.parse(scormData);
                localStorage.setItem('cmi.suspend_data', scormDatas['cmi.suspend_data']);
              }
              if (this.myModule) {
                this.viewer = this.scormWindowService.open(this.myModule.moduleUrl);

              }

            }, error => {
              if (error.status === 404 ) {
                this.loadCoursesHttpStatus = 'completed';
                } else {
                  this.loadCoursesHttpStatus = 'error';
                }
            });
        } else {
          localStorage.setItem('cmi.core.lesson_mode', 'browse');
          localStorage.setItem('cmi.core.lesson_status', 'not attempted');
          localStorage.setItem('cmi.suspend_data', '');
          this.viewer = this.scormWindowService.open(this.myModule.moduleUrl);

        }
      }
    }, error => {
          if (error.status === 404 ) {
            this.loadCoursesHttpStatus = 'completed';
            } else {
              this.loadCoursesHttpStatus = 'error';
            }

      });
  }

  backCourses():void {
   // this.router.navigate(['user/lms-courses']);
  //  this.ngxService.start();
  // this.scormService.LMSCommit(false,false,null,true)
  // this.scormWindowService.close(false)
    this.location.back()
    // this.ngxService.stop();
    // sessionStorage.removeItem("finalscore");
  }

  openSnackBar(message: string, action: string):void {
    this.snackBar.open(message, action, {
      duration: 4000,
    });
  }



}
