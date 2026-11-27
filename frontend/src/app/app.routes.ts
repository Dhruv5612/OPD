import { Routes } from '@angular/router';
import { PatientListComponent } from './patients/patient-list.component';
import { AppointmentListComponent } from './appointments/appointment-list.component';
import { ConsultationFormComponent } from './consultations/consultation-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/patients', pathMatch: 'full' },
  { path: 'patients', component: PatientListComponent },
  { path: 'appointments', component: AppointmentListComponent },
  { path: 'consultations', component: ConsultationFormComponent }
];
