import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-enrole',
  templateUrl: './enrole.component.html',
  styleUrls: ['./enrole.component.scss']
})
export class EnroleComponent implements OnInit, OnDestroy {
courseId:string;
courseName:string;
  
constructor(@Inject(DOCUMENT) private documentService,private route: ActivatedRoute, private translateService:TranslateService) { }

  ngOnInit():void {
    this.documentService.body.classList.add('blueBg');
    this.translateService.use("es");
    
    this.route.queryParams.subscribe(params => {
      this.courseId = params['courseId'];
      this.courseName = params['courseName'];
      if(this.courseName) {
        sessionStorage.setItem('courseName', this.courseName.trim() );
      }
    })
  }

  ngOnDestroy():void{
    this.documentService.body.classList.remove('blueBg');
  }



}
