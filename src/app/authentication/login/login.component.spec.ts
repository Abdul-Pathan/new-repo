import { HttpClientModule } from '@angular/common/http';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material';
import { Router, RouterModule } from '@angular/router';
import { MessageComponent } from 'src/app/component/alert/alert.component';

import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LoginComponent, MessageComponent ],
      imports: [ReactiveFormsModule, HttpClientModule, RouterModule.forRoot([]), MatSnackBarModule],

    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('login form should be invalid', () => {
    expect(component.loginForm.valid).toBeFalsy();
  });


  it('login form userName field should be invalid', () => {
    expect(component.loginForm.get('userName').invalid).toBeTruthy();
  });

  it('login form password field should be invalid', () => {
    expect(component.loginForm.get('password').invalid).toBeTruthy();
  });

  it('(regex) password "Aa@12345" should be valid', () => {
    component.loginForm.get('password').setValue('Aa@12345');
    expect(component.loginForm.get('password').valid).toBeTruthy();
  });

  it('(regex)  password "Test@123" should be valid', () => {
    component.loginForm.get('password').setValue('Test@123');
    expect(component.loginForm.get('password').valid).toBeTruthy();
  });

  it('(regex) password "Test@12" length less than 8 should be invalid ', () => {
    component.loginForm.get('password').setValue('Test@12');
    expect(component.loginForm.get('password').invalid).toBeTruthy();
  });

  it('(regex) password Test@12345678" length greater than 12 should be invalid', () => {
    component.loginForm.get('password').setValue('Test@12345678');
    expect(component.loginForm.get('password').invalid).toBeTruthy();
  });

  xit('Html should contain element with id userName', () => {
    fixture.detectChanges();
    const element = fixture.nativeElement.querySelector('form');
    expect(element.innerHtml).toContain('input');
  });

});
