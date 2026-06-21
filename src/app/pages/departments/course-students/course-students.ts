import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { DepartmentService } from '../../../services/department';
import { iCourseStudents } from '../../../models/course-students';

@Component({
  selector: 'app-course-students',
  imports: [FormsModule],
  templateUrl: './course-students.html',
  styleUrl: './course-students.css',
})
export class CourseStudents {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private departmentService = inject(DepartmentService);

  data = signal<iCourseStudents | null>(null);

  deptId = 0;
  courseId = 0;

  constructor() {
    this.deptId = Number(this.route.snapshot.paramMap.get('deptId'));

    this.courseId = Number(this.route.snapshot.paramMap.get('courseId'));

    this.loadStudents();
  }

  loadStudents() {
    this.departmentService.getCourseStudents(this.deptId, this.courseId).subscribe({
      next: (res) => {
        this.data.set(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  save() {
    const body = this.data();

    if (!body) return;

    this.departmentService.saveCourseStudents(body).subscribe({
      next: () => {
        alert('Degrees Saved Successfully');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  back() {
    this.router.navigate(['/departments', this.deptId, 'courses']);
  }
}
