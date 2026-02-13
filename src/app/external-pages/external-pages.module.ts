import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnroleComponent } from './enrole/enrole.component';
import { RouterModule, Routes } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';

import { ComponentModule } from '../component/components.module';
import { EnroleHttpLoaderFactory } from '../core/service/MultiTranslationFactory';

const route:Routes = [{
  path:'enrole',
  component:EnroleComponent
}]
@NgModule({
  declarations: [EnroleComponent],
  imports: [
    CommonModule,
    ComponentModule,
    HttpClientModule,
    RouterModule.forChild(route),
    TranslateModule.forChild({
      loader: {provide: TranslateLoader, useFactory: EnroleHttpLoaderFactory, deps: [HttpClient]}, isolate:true
    })
  ],
  providers:[TranslateService]
})
export class ExternalPagesModule { }

