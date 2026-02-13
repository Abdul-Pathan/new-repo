import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LmsUserCoursesComponent } from './lms-user-courses.component';

describe('LmsUserCoursesComponent', () => {
  let component: LmsUserCoursesComponent;
  let fixture: ComponentFixture<LmsUserCoursesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LmsUserCoursesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LmsUserCoursesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
