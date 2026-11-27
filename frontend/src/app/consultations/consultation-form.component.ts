import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Appointment, Consultation, ConsultationRequest, Patient } from '../models/models';

@Component({
  selector: 'app-consultation-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './consultation-form.component.html'
})
export class ConsultationFormComponent implements OnInit {

  todayAppointments: Appointment[] = [];
  patients: Patient[] = [];
  completedConsultations: Consultation[] = [];
  selectedAppointment: Appointment | null = null;
  currentConsultation: Consultation | null = null;
  successMessage = '';
  errorMessage = '';
  selectedPatientId = 0;

  consultationForm: ConsultationRequest = {
    appointmentId: 0,
    bloodPressure: '',
    temperature: '',
    notes: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadTodayAppointments();
    this.loadPatients();
  }

  loadTodayAppointments(): void {
    this.apiService.getTodayAppointments().subscribe({
      next: (data) => {
        this.todayAppointments = data.filter(a => a.status === 'BOOKED');
      },
      error: () => this.errorMessage = 'Failed to load appointments. Is the backend running?'
    });
  }

  loadPatients(): void {
    this.apiService.getAllPatients().subscribe({
      next: (data) => this.patients = data,
      error: () => {}
    });
  }

  onAppointmentSelect(value: any): void {
    const id = Number(value);
    if (!id) {
      this.selectedAppointment = null;
      return;
    }

    this.selectedAppointment = this.todayAppointments.find(a => a.id === id) || null;
    this.consultationForm.appointmentId = id;

    // Check if a consultation already exists for this appointment (204 returns null)
    this.apiService.getConsultationByAppointment(id).subscribe({
      next: (consultation) => {
        if (consultation) {
          this.currentConsultation = consultation;
          this.consultationForm.bloodPressure = consultation.bloodPressure || '';
          this.consultationForm.temperature = consultation.temperature || '';
          this.consultationForm.notes = consultation.notes || '';
        } else {
          this.currentConsultation = null;
          this.consultationForm.bloodPressure = '';
          this.consultationForm.temperature = '';
          this.consultationForm.notes = '';
        }
      },
      error: () => {
        this.errorMessage = 'Failed to check existing consultation';
      }
    });
  }

  saveConsultation(): void {
    if (!this.consultationForm.appointmentId) {
      this.errorMessage = 'Please select an appointment first';
      return;
    }

    this.apiService.saveConsultation(this.consultationForm).subscribe({
      next: (consultation) => {
        this.currentConsultation = consultation;
        this.successMessage = 'Consultation saved successfully!';
        this.errorMessage = '';
        setTimeout(() => this.successMessage = '', 4000);
      },
      error: () => {
        this.errorMessage = 'Failed to save consultation';
        this.successMessage = '';
      }
    });
  }

  markComplete(): void {
    if (!this.currentConsultation?.id) {
      this.errorMessage = 'Please save the consultation first';
      return;
    }

    this.apiService.markComplete(this.currentConsultation.id).subscribe({
      next: () => {
        this.successMessage = 'Consultation marked as complete! ✓';
        this.errorMessage = '';
        this.currentConsultation = null;
        this.selectedAppointment = null;
        this.consultationForm = { appointmentId: 0, bloodPressure: '', temperature: '', notes: '' };
        this.loadTodayAppointments();
        if (this.selectedPatientId) {
          this.loadCompletedConsultations();
        }
        setTimeout(() => this.successMessage = '', 4000);
      },
      error: () => {
        this.errorMessage = 'Failed to mark consultation as complete';
        this.successMessage = '';
      }
    });
  }

  loadCompletedConsultations(): void {
    if (!this.selectedPatientId) {
      this.completedConsultations = [];
      return;
    }
    this.apiService.getCompletedConsultations(this.selectedPatientId).subscribe({
      next: (data) => this.completedConsultations = data,
      error: () => this.errorMessage = 'Failed to load completed consultations'
    });
  }
}
