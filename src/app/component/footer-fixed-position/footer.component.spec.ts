import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterFixedPostionComponent } from './footer.component';

describe('FooterFixedPostionComponent', () => {
  let component: FooterFixedPostionComponent;
  let fixture: ComponentFixture<FooterFixedPostionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FooterFixedPostionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterFixedPostionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
