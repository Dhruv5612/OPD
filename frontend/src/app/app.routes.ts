import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';
import { ConsultationFormComponent } from './consultations/consultation-form.component';
import { roleGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'patient-dashboard', component: PatientDashboardComponent, canActivate: [roleGuard('PATIENT')] },
  { path: 'doctor-dashboard', component: ConsultationFormComponent, canActivate: [roleGuard('DOCTOR')] },
  { path: '**', redirectTo: '/login' }
];
