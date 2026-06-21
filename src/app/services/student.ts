import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7015/api/Student';

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.apiUrl}/get`);
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}/getById/${id}`);
  }

  // getStudentByName(name: string): Observable<Student> {
  //   return this.http.get<Student>(`${this.apiUrl}/studentByName/${name}`);
  // }

  addStudent(student: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/post`, student);
  }

  updateStudent(id: number, student: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/put/${id}`, student);
  }

  deleteStudent(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteStudent/${id}`);
  }
}
