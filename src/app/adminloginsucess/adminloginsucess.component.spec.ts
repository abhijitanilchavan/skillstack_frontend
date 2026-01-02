import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminloginsucessComponent } from './adminloginsucess.component';

describe('AdminloginsucessComponent', () => {
  let component: AdminloginsucessComponent;
  let fixture: ComponentFixture<AdminloginsucessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminloginsucessComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminloginsucessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
