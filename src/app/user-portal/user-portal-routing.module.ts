import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DeactivateLauchCourseGuard } from './launch-course/launch-course.deactivate.gaurd';
import { UserPortalComponent } from './user-portal.component';

import { LmsUserCoursesComponent } from './lms-user-courses/lms-user-courses.component';

import { LaunchCourseComponent } from './launch-course/launch-course.component';
import { AuthGuard } from '../core/gaurd/auth.guard';
import {CourseLandingPageComponent} from './landing-page/course-landing-page/course-landing-page.component';

const routes: Routes = [{
    path: '', component: UserPortalComponent,
    canActivate: [AuthGuard],
    children: [
        { 
            path: '', 
            redirectTo: 'lms-courses', 
            pathMatch: 'full', 
            canActivateChild: [AuthGuard] 
        },
        { 
            path: 'lms-courses', 
            component: LmsUserCoursesComponent, 
            canActivateChild: [AuthGuard] 
        },
        { 
            path: 'launch-course', 
            component: LaunchCourseComponent, 
            canActivateChild: [AuthGuard], 
            canDeactivate: [DeactivateLauchCourseGuard] 
        },
        { 
            path: 'course/:id', 
            component: CourseLandingPageComponent, 
            canActivateChild: [AuthGuard] 
        }

    ]
}];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
    providers: [DeactivateLauchCourseGuard]
})
export class UserPortalRoutingModule { }
