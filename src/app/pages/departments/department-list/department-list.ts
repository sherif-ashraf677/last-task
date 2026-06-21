import { CommonModule } from '@angular/common';
import { Component, inject , signal, WritableSignal} from '@angular/core';
import { RouterLink } from '@angular/router';

import { DepartmentService } from '../../../services/department';
import { Department } from '../../../models/department.model';

@Component({
  selector: 'app-department-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './department-list.html',
  styleUrl: './department-list.css',
})
export class DepartmentList {
  departmentService = inject(DepartmentService);
  departments:WritableSignal<Department[]>=signal([]);

  // departments: Department[] = [];

  // departments = signal<Department[]>([]);
  // departments: WritableSignal<Department[]> = signal([]);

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

  deleteDepartment(id: number) {
    if (!confirm('Delete Department?')) return;

    this.departmentService.deleteDepartment(id).subscribe({
      next: () => {
        this.loadDepartments();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
