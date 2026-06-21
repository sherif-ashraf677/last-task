import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../services/student';

@Component({
  selector: 'app-student-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './student-edit.html',
  styleUrl: './student-edit.css',
})
export class StudentEdit implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  studentService = inject(StudentService);

  studentId = 0;

  studentForm = new FormGroup({
    name: new FormControl<string>(''),
    age: new FormControl<number>(0),
    email: new FormControl<string>(''),
    deptNo: new FormControl<number>(0),
  });

  ngOnInit() {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    this.studentService.getStudentById(this.studentId).subscribe({
      next: (student) => {
        this.studentForm.patchValue({
          name: student.name,
          age: student.age,
          email: student.email,
          deptNo: student.deptNo, // 👈 مهم (مش departmentId)
        });
      },
      error: (err) => {
        console.error('Error loading student', err);
      },
    });
  }

  saveChanges() {
    const payload = {
      name: this.studentForm.value.name,
      age: this.studentForm.value.age,
      email: this.studentForm.value.email,
      deptNo: this.studentForm.value.deptNo,
    };

    this.studentService.updateStudent(this.studentId, payload).subscribe({
      next: () => {
        this.router.navigate(['/students']);
      },
      error: (err) => {
        console.error('Update failed', err);
      },
    });
  }

  back() {
    this.router.navigate(['/students']);
  }
}
