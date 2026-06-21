import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { DepartmentService } from '../../../services/department';

@Component({
  selector: 'app-department-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './department-edit.html',
  styleUrl: './department-edit.css',
})
export class DepartmentEdit {
  route = inject(ActivatedRoute);

  router = inject(Router);

  departmentService = inject(DepartmentService);

  departmentId = 0;

  departmentForm = new FormGroup({
    deptId: new FormControl(0),
    name: new FormControl(''),
    capacity: new FormControl(0),
    instructorId: new FormControl(0),
  });

  constructor() {
    this.departmentId = Number(this.route.snapshot.paramMap.get('id'));

    this.departmentService.getDepartmentById(this.departmentId).subscribe({
      next: (department) => {
        this.departmentForm.patchValue({
          deptId: department.deptId,

          name: department.name,

          capacity: department.capacity,

          instructorId: department.instructorId,
        });
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  saveChanges() {
    this.departmentService
      .updateDepartment(this.departmentId, this.departmentForm.value as any)
      .subscribe({
        next: () => {
          this.router.navigate(['/departments']);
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
