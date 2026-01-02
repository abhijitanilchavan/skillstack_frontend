import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditcoursedetailspageComponent } from './editcoursedetailspage.component';

describe('EditcoursedetailspageComponent', () => {
  let component: EditcoursedetailspageComponent;
  let fixture: ComponentFixture<EditcoursedetailspageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditcoursedetailspageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditcoursedetailspageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
