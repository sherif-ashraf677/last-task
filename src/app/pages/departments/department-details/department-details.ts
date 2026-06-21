import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { DepartmentService } from '../../../services/department';
import { Department } from '../../../models/department.model';

@Component({
  selector: 'app-department-details',
  imports: [],
  templateUrl: './department-details.html',
  styleUrl: './department-details.css',
})
export class DepartmentDetails {
  route = inject(ActivatedRoute);

  router = inject(Router);

  departmentService = inject(DepartmentService);

  // department?: Department;
  department = signal<Department | null>(null);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.departmentService.getDepartmentById(id).subscribe({
      next: (data) => {
        this.department.set(data);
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
