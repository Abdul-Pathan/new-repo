import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { ScormWindowService } from '../../services/scorm.window.service';
import { CurrentUserInterface } from 'src/app/types/current-user.interface';
import { TranslateService } from '@ngx-translate/core';

export interface CanComponentDeactivate {
    isCourseLaunched(): boolean;
}

@Injectable()
export class DeactivateLauchCourseGuard implements CanDeactivate<CanComponentDeactivate> {

    constructor(public translate : TranslateService, private scormWindowService: ScormWindowService) {}
    canDeactivate( component: CanComponentDeactivate): boolean {

      const currentUser: CurrentUserInterface = JSON.parse(sessionStorage.getItem('userObject'));

      if (!currentUser) {
        return true;
      }

      if (currentUser && component.isCourseLaunched()) {
//           const confirmBeforeClose = confirm('You have unsaved changes! If you leave, your changes will be lost.');
//           const confirmBeforeClose = confirm(this.translate.instant('unsaved_changes'));
//           console.log("confirmBeforeClose",confirmBeforeClose)
//           if (confirmBeforeClose) {
//           this.scormWindowService.close(false);
//           return true;
//         }
        this.scormWindowService.close(false);
        return true;
      }

      return false;
  }

}
""
