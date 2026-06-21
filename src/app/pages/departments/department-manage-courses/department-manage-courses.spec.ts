import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentManageCourses } from './department-manage-courses';

describe('DepartmentManageCourses', () => {
  let component: DepartmentManageCourses;
  let fixture: ComponentFixture<DepartmentManageCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentManageCourses],
    }).compileComponents();

    fixture = TestBed.createComponent(DepartmentManageCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
