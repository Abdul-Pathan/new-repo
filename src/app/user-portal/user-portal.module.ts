import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { A11yModule } from '@angular/cdk/a11y';
import { BidiModule } from '@angular/cdk/bidi';
import { ObserversModule } from '@angular/cdk/observers';
import { OverlayModule } from '@angular/cdk/overlay';
import { PlatformModule } from '@angular/cdk/platform';
import { PortalModule } from '@angular/cdk/portal';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

import { ComponentModule } from '../component/components.module';
import { UserPortalRoutingModule } from './user-portal-routing.module';

import { UserPortalComponent } from './user-portal.component';
import { LmsUserCoursesComponent } from './lms-user-courses/lms-user-courses.component';
import { LaunchCourseComponent } from './launch-course/launch-course.component';

import { UserService } from '../services/userService';
import { HttpClient } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';

import { LandingPageModule } from './landing-page/landing-page.module';
import { HttpLoaderFactory } from '../core/service/MultiTranslationFactory';


@NgModule({
  declarations: [
    UserPortalComponent,
    LmsUserCoursesComponent,
    LaunchCourseComponent
  ],
  imports: [
    A11yModule,
    BidiModule,
    ObserversModule,
    OverlayModule,
    CommonModule,
    PlatformModule,
    PortalModule,
    LandingPageModule,
    UserPortalRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    ComponentModule,
    NgbModule,
    NgbDropdownModule,
    TranslateModule.forRoot({
      loader: {provide: TranslateLoader, useFactory: HttpLoaderFactory, deps: [HttpClient]}
    })
  ],

  providers: [UserService]

})
export class UserPortalModule { }
