import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentShowCourses } from './department-show-courses';

describe('DepartmentShowCourses', () => {
  let component: DepartmentShowCourses;
  let fixture: ComponentFixture<DepartmentShowCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentShowCourses],
    }).compileComponents();

    fixture = TestBed.createComponent(DepartmentShowCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
