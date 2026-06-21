import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../services/student';
import { Student } from '../../../models/student.model';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private studentService = inject(StudentService);

  // student?: Student;
  student = signal<Student | null>(null);
  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.studentService.getStudentById(id).subscribe({
      next: (data) => {
        this.student.set(data);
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
