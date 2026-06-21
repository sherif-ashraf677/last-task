import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Student } from '../../../models/student.model';
import { StudentService } from '../../../services/student';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  studentService = inject(StudentService);

  // students: Student[] = [];
  // students = signal<Student[]>([]);
  students: WritableSignal<Student[]> = signal([]);
  constructor() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students.set(data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  deleteStudent(id: number) {
    if (!confirm('Delete Student?')) return;

    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.loadStudents();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
