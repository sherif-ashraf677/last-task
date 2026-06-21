import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DepartmentService } from '../../../services/department';
import { DepartmentCourses } from '../../../models/department-courses';

@Component({
  selector: 'app-department-show-courses',
  imports: [RouterLink],
  templateUrl: './department-show-courses.html',
  styleUrl: './department-show-courses.css',
})
export class DepartmentShowCourses {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private departmentService = inject(DepartmentService);

  department = signal<DepartmentCourses | null>(null);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.departmentService.getDepartmentCourses(id).subscribe({
      next: (res) => {
        this.department.set(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  back() {
    this.router.navigate(['/departments']);
  }
}
