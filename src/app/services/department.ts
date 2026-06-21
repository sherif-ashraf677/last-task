import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department } from '../models/department.model';
import { DepartmentCourses } from '../models/department-courses';
import { ManageDepartmentCourses } from '../models/manage-department-courses';
import { iCourseStudents } from '../models/course-students';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  http = inject(HttpClient);

  apiUrl = 'https://localhost:7015/api/Department';

  getAllDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.apiUrl}/get`);
  }

  getDepartmentById(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/getById/${id}`);
  }

  addDepartment(department: Department): Observable<any> {
    return this.http.post(`${this.apiUrl}/post`, department);
  }

  updateDepartment(id: number, department: Department): Observable<any> {
    return this.http.put(`${this.apiUrl}/put/${id}`, department);
  }

  deleteDepartment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteDepartment/${id}`);
  }

  getDepartmentCourses(id: number) {
    return this.http.get<DepartmentCourses>(`${this.apiUrl}/${id}/courses`);
  }

  getManageCourses(id: number) {
    return this.http.get<ManageDepartmentCourses>(`${this.apiUrl}/${id}/manage-courses`);
  }

  updateDepartmentCourses(deptId: number, data: any) {
    return this.http.post(`${this.apiUrl}/${deptId}/manage-courses`, data);
  }

  getCourseStudents(deptId: number, courseId: number) {
    return this.http.get<iCourseStudents>(`${this.apiUrl}/${deptId}/courses/${courseId}/students`);
  }

  // saveCourseStudents(data: CourseStudents) {
  //   return this.http.post(`${this.apiUrl}/course-students`, data);
  // }
  saveCourseStudents(data: iCourseStudents) {
    return this.http.post(`${this.apiUrl}/course-students`, {
      deptId: data.deptId,
      courseId: data.courseId,
      students: data.students,
    });
  }
}
// https://localhost:7015/api/Department/course-students