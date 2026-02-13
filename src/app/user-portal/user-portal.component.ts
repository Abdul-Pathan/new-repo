import { Component, HostListener, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { UserService } from '../services/userService';
import { TranslateService } from '@ngx-translate/core';
import { SessionTrackingService } from '../services/session-tracking-service';

@Component({
  selector: 'app-user-portal',
  templateUrl: './user-portal.component.html',
  styleUrls: ['./user-portal.component.scss']
})
export class UserPortalComponent implements OnInit {
  constructor(public location: Location, public userService: UserService, private sessionTrackingService: SessionTrackingService, private translateService: TranslateService) { }

  ngOnInit() {
    this.sessionTrackingService.startSession();
    this.translateService.setDefaultLang('es');
  }

  @HostListener('click',/*  ['$event.target'] */)
  onClick() {
    this.sessionTrackingService.setIdeal(false);
  }
  @HostListener('keydown', /* ['$event.target'] */)
  keydownHandler() {
    this.sessionTrackingService.setIdeal(false);
  }

  @HostListener('mousemove', /* ['$event.target'] */)
  mousemoveHandler() {
    this.sessionTrackingService.setIdeal(false);
  }

  @HostListener('scroll', /* ['$event.target'] */)
  scrollHandler() {
    this.sessionTrackingService.setIdeal(false);
  }

  removeProgressBar() {
    const titlee = this.location.prepareExternalUrl(this.location.path());

    if (titlee.includes('contents')) {
      return false;
    } else {
      return true;
    }
  }

  ngOnDestroy() {
    this.sessionTrackingService.stopTimers()
  }

}
