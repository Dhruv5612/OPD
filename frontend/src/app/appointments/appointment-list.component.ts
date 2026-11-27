import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Patient, Appointment, AppointmentRequest } from '../models/models';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-list.component.html'
})
export class AppointmentListComponent implements OnInit {

  appointments: Appointment[] = [];
  patients: Patient[] = [];
  showForm = false;
  successMessage = '';
  errorMessage = '';
  viewMode: 'today' | 'all' = 'today';

  doctors = ['Dr. Sharma', 'Dr. Patel', 'Dr. Gupta', 'Dr. Kumar', 'Dr. Singh'];

  newAppointment: AppointmentRequest = {
    patientId: 0,
    doctorName: '',
    appointmentDate: '',
    appointmentTime: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadTodayAppointments();
    this.loadPatients();
    // Default date = today
    this.newAppointment.appointmentDate = new Date().toISOString().split('T')[0];
  }

  loadPatients(): void {
    this.apiService.getAllPatients().subscribe({
      next: (data) => this.patients = data,
      error: () => this.errorMessage = 'Failed to load patients'
    });
  }

  loadTodayAppointments(): void {
    this.viewMode = 'today';
    this.apiService.getTodayAppointments().subscribe({
      next: (data) => this.appointments = data,
      error: () => this.errorMessage = 'Failed to load appointments'
    });
  }

  loadAllAppointments(): void {
    this.viewMode = 'all';
    this.apiService.getAllAppointments().subscribe({
      next: (data) => this.appointments = data,
      error: () => this.errorMessage = 'Failed to load appointments'
    });
  }

  bookAppointment(): void {
    if (!this.newAppointment.patientId || !this.newAppointment.doctorName ||
        !this.newAppointment.appointmentDate || !this.newAppointment.appointmentTime) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    this.apiService.bookAppointment(this.newAppointment).subscribe({
      next: (appointment) => {
        this.successMessage = `Appointment booked for ${appointment.patient.name} with ${appointment.doctorName}!`;
        this.errorMessage = '';
        this.showForm = false;
        this.resetForm();
        this.viewMode === 'today' ? this.loadTodayAppointments() : this.loadAllAppointments();
        setTimeout(() => this.successMessage = '', 4000);
      },
      error: () => {
        this.errorMessage = 'Failed to book appointment. Please try again.';
        this.successMessage = '';
      }
    });
  }

  resetForm(): void {
    this.newAppointment = {
      patientId: 0,
      doctorName: '',
      appointmentDate: new Date().toISOString().split('T')[0],
      appointmentTime: ''
    };
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    this.errorMessage = '';
    if (!this.showForm) { this.resetForm(); }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'BOOKED':    return 'bg-info text-dark';
      case 'COMPLETED': return 'bg-success';
      case 'CANCELLED': return 'bg-danger';
      default:          return 'bg-secondary';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'BOOKED':    return 'fa-clock';
      case 'COMPLETED': return 'fa-check-circle';
      case 'CANCELLED': return 'fa-times-circle';
      default:          return 'fa-question-circle';
    }
  }
}
