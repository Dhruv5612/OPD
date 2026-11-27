import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthUser } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly storageKey = 'opd_user';

  constructor(private router: Router) {}

  setUser(user: AuthUser): void {
    localStorage.setItem(this.storageKey, JSON.stringify(user));
  }

  getUser(): AuthUser | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) { return null; }
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.router.navigate(['/login']);
  }
}
