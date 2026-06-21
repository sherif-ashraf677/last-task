import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ManageDepartmentCourses } from '../../../models/manage-department-courses';
import { DepartmentService } from '../../../services/department';

@Component({
  selector: 'app-department-manage-courses',
  imports: [CommonModule,FormsModule],
  templateUrl: './department-manage-courses.html',
  styleUrl: './department-manage-courses.css',
})

export class DepartmentManageCourses {
  private route = inject(ActivatedRoute);

  private router = inject(Router);

  private departmentService = inject(DepartmentService);

  data = signal<ManageDepartmentCourses | null>(null);

  selectedAdd: number[] = [];

  selectedRemove: number[] = [];

  deptId = 0;

  constructor() {
    this.deptId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadCourses();
  }

  loadCourses() {
    this.departmentService.getManageCourses(this.deptId).subscribe({
      next: (res) => {
        this.data.set(res);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  addCourse(id: number) {
    if (this.selectedAdd.includes(id)) {
      this.selectedAdd = this.selectedAdd.filter((x) => x != id);
    } else {
      this.selectedAdd.push(id);
    }
  }

  removeCourse(id: number) {
    if (this.selectedRemove.includes(id)) {
      this.selectedRemove = this.selectedRemove.filter((x) => x != id);
    } else {
      this.selectedRemove.push(id);
    }
  }

  save() {
    let body = {
      deptId: this.deptId,

      addCourses: this.selectedAdd,

      removeCourses: this.selectedRemove,
    };

    this.departmentService.updateDepartmentCourses(this.deptId, body).subscribe({
      next: () => {
        alert('Courses Updated');

        this.loadCourses();

        this.selectedAdd = [];

        this.selectedRemove = [];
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