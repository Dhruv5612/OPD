import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { AuthService } from '../services/auth.service';
import { GeneratedCredentials, LoginRequest } from '../models/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {

  selectedRole: 'PATIENT' | 'DOCTOR' = 'PATIENT';

  credentials: LoginRequest = {
    email: '',
    password: '',
    role: 'PATIENT'
  };

  generated: GeneratedCredentials | null = null;
  errorMessage = '';
  loading = false;

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.navigateByRole(user.role);
    }
  }

  selectRole(role: 'PATIENT' | 'DOCTOR'): void {
    this.selectedRole = role;
    this.credentials = { email: '', password: '', role };
    this.generated = null;
    this.errorMessage = '';
  }

  login(): void {
    if (!this.credentials.email || !this.credentials.password) {
      this.errorMessage = 'Please enter both email and password';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.credentials.role = this.selectedRole;

    this.apiService.login(this.credentials).subscribe({
      next: (user) => {
        this.loading = false;
        this.authService.setUser(user);
        this.navigateByRole(user.role);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.error || 'Invalid email or password';
      }
    });
  }

  generateDemoCredentials(): void {
    this.errorMessage = '';
    this.apiService.generateCredentials(this.selectedRole).subscribe({
      next: (creds) => {
        this.generated = creds;
        this.credentials.email = creds.email;
        this.credentials.password = creds.password;
      },
      error: () => {
        this.errorMessage = 'Failed to generate credentials. Is the backend running?';
      }
    });
  }

  fillDefaultDemo(): void {
    if (this.selectedRole === 'DOCTOR') {
      this.credentials.email = 'doctor@opd.com';
      this.credentials.password = 'opd123';
    } else {
      this.credentials.email = 'patient@opd.com';
      this.credentials.password = 'patient123';
    }
    this.errorMessage = '';
  }

  private navigateByRole(role: string): void {
    this.router.navigate([role === 'DOCTOR' ? '/doctor-dashboard' : '/patient-dashboard']);
  }
}
