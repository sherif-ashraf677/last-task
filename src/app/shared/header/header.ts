import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AccountService } from '../../services/account';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  accountService = inject(AccountService);
  router = inject(Router);
  ngOnInit(): void {
    this.loadUserData();
  }

  private loadUserData(): void {
    this.accountService.decodeToken();
  }

  logout(): void {
    this.accountService.logout();
    this.router.navigate(['/login']);
  }
}
