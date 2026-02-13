import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthAlertDialogComponent } from './auth-alertcomponent';

describe('LogoutConfirmationDialogComponent', () => {
  let component: AuthAlertDialogComponent;
  let fixture: ComponentFixture<AuthAlertDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AuthAlertDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthAlertDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
