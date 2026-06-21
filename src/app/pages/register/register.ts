import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AccountService } from '../../services/account';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
})
export class Register {
  accountService = inject(AccountService);
  router = inject(Router);

  registerForm = new FormGroup({
    userName: new FormControl(''),
    fullName: new FormControl(''),
    email: new FormControl(''),
    age: new FormControl(0),
    password: new FormControl(''),
  });

  register() {
    this.accountService.register(this.registerForm.getRawValue()).subscribe({
      next: () => {
        alert('Registered Successfully');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
