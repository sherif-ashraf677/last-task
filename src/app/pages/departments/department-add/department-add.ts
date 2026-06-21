import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DepartmentService } from '../../../services/department';
import { Router } from '@angular/router';

@Component({
  selector: 'app-department-add',
  imports: [ReactiveFormsModule],
  templateUrl: './department-add.html',
  styleUrl: './department-add.css',
})
export class DepartmentAdd {
  departmentService = inject(DepartmentService);

  router = inject(Router);

  departmentForm = new FormGroup({
    deptId: new FormControl(0),
    name: new FormControl(''),
    capacity: new FormControl(0),
    instructorId: new FormControl(0),
  });

  addDepartment() {
    this.departmentService.addDepartment(this.departmentForm.value as any).subscribe({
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
