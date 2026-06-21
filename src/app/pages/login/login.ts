import { Component, inject } from '@angular/core';
import { AccountService } from '../../services/account';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  accountService = inject(AccountService);
  router = inject(Router);

  loginForm = new FormGroup({
    userName: new FormControl(''),
    password: new FormControl(''),
  });

  login() {
    this.accountService.login(this.loginForm.getRawValue()).subscribe({
      next: (res: any) => {
        this.accountService.saveToken(res.token);
        // console.log(res.token);
        // console.log(this.accountService.decodeToken());
        this.accountService.decodeToken();
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
