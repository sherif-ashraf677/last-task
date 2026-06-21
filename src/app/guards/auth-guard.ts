import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccountService } from '../services/account';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AccountService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  const token = localStorage.getItem('token');

  if (token) {
    return true;
  }

  router.navigate(['/login']);

  return false;
};
