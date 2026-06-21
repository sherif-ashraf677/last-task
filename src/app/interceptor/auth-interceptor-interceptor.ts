import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AccountService } from '../services/account';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
const auth = inject(AccountService);
const token = auth.getToken();

if (token) {
  req = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });
}
  return next(req);
};