import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientListComponent } from '../patients/patient-list.component';
import { AppointmentListComponent } from '../appointments/appointment-list.component';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, PatientListComponent, AppointmentListComponent],
  templateUrl: './patient-dashboard.component.html'
})
export class PatientDashboardComponent {
  activeTab: 'patients' | 'appointments' = 'patients';
}
