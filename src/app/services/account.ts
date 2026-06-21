import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { Observable } from 'rxjs';
import { Jwtpayload2 } from '../models/jwtpayload2';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private http = inject(HttpClient);
  // POST
  // /api/Account / register

  //roles

  isAdmin = false;
  isUser = false;
  isStudent = false;
  isInstructor = false;

  private baseUrl = 'https://localhost:7115/api/Account';

  // REGISTER
  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data, { responseType: 'text' });
  }

  // LOGIN
  login(data: any): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.baseUrl}/login`, data);
  }

  // SAVE TOKEN
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  // GET TOKEN
  getToken(): string | null {
    return localStorage.getItem('token');
  }
  aud = '';
  exp = 0;
  iss = '';
  role = '';
  userName = '';
  nameidentifier = '';
  // DECODE TOKEN
  decodeToken(): any {
    const token = this.getToken();
    if (!token) return null;
    let value = jwtDecode<Jwtpayload2>(token);
    this.aud = value.aud;
    this.exp = value.exp;
    this.role = value['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
    this.userName = value['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'];
    this.nameidentifier =
      value['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
    this.iss = value.iss;
    console.log(token);
    console.log(value);
    if (value['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'].includes('Admin'))
      this.isAdmin = true;
    if (value['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'].includes('User'))
      this.isUser = true;
    if (value['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'].includes('Student'))
      this.isStudent = true;
    if (
      value['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'].includes('Instructor')
    )
      this.isInstructor = true;
    value['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'].includes('Instructor');
    console.log(
      `isAdmin = ${this.isAdmin} , isUser = ${this.isUser} , isStudent = ${this.isStudent} , isInstructor = ${this.isInstructor}`,
    );
    return value;
  }
  getCurrentUser() {
    return this.decodeToken();
  }

  // CHECK LOGIN
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // LOGOUT
  logout() {
    localStorage.removeItem('token');
    this.aud = '';
    this.exp = 0;
    this.iss = '';
    this.role = '';
    this.userName = '';
    this.nameidentifier = '';

    this.isAdmin = false;
    this.isUser = false;
    this.isStudent = false;
    this.isInstructor = false;
  }
}
