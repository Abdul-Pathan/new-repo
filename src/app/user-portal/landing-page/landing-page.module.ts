import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseLandingPageComponent } from './course-landing-page/course-landing-page.component';
import { RouterModule } from '@angular/router';
import { ComponentModule } from 'src/app/component/components.module';

@NgModule({
  declarations: [CourseLandingPageComponent],
  imports: [
    CommonModule,
    RouterModule,
    ComponentModule
  ],
  exports:[CourseLandingPageComponent],
})
export class LandingPageModule { }
 