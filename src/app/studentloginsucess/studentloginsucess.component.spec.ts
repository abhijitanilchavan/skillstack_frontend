import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentloginsucessComponent } from './studentloginsucess.component';

describe('StudentloginsucessComponent', () => {
  let component: StudentloginsucessComponent;
  let fixture: ComponentFixture<StudentloginsucessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentloginsucessComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentloginsucessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
