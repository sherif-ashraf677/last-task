import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { StudentService } from '../../../services/student';
import { DepartmentService } from '../../../services/department';

import { Router } from '@angular/router';
import { Department } from '../../../models/department.model';

@Component({
  selector: 'app-student-add',
  imports: [ReactiveFormsModule],
  templateUrl: './student-add.html',
  styleUrl: './student-add.css',
})
export class StudentAdd {
  studentService = inject(StudentService);

  departmentService = inject(DepartmentService);

  router = inject(Router);

  departments = signal<Department[]>([]);

  studentForm = new FormGroup({
    name: new FormControl(''),

    age: new FormControl(0),

    email: new FormControl(''),

    deptNo: new FormControl(0),
  });

  constructor() {
    this.loadDepartments();
  }

  loadDepartments() {
    this.departmentService.getAllDepartments().subscribe({
      next: (data) => {
        this.departments.set(data);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  addStudent() {
    this.studentService.addStudent(this.studentForm.value).subscribe({
      next: () => {
        this.router.navigate(['/students']);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  back() {
    this.router.navigate(['/students']);
  }
}
