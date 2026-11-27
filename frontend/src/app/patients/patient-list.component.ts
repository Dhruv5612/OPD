import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Patient } from '../models/models';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-list.component.html'
})
export class PatientListComponent implements OnInit {

  patients: Patient[] = [];
  searchKeyword = '';
  showForm = false;
  successMessage = '';
  errorMessage = '';

  newPatient: Patient = {
    name: '',
    gender: 'Male',
    age: 0,
    phoneNumber: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.apiService.getAllPatients().subscribe({
      next: (data) => this.patients = data,
      error: () => this.errorMessage = 'Failed to load patients. Is the backend running?'
    });
  }

  searchPatients(): void {
    if (this.searchKeyword.trim()) {
      this.apiService.searchPatients(this.searchKeyword).subscribe({
        next: (data) => this.patients = data,
        error: () => this.errorMessage = 'Search failed'
      });
    } else {
      this.loadPatients();
    }
  }

  registerPatient(): void {
    if (!this.newPatient.name || !this.newPatient.phoneNumber || this.newPatient.age <= 0) {
      this.errorMessage = 'Please fill in all required fields correctly';
      return;
    }

    this.apiService.registerPatient(this.newPatient).subscribe({
      next: (patient) => {
        this.successMessage = `Patient "${patient.name}" registered successfully!`;
        this.errorMessage = '';
        this.showForm = false;
        this.resetForm();
        this.loadPatients();
        setTimeout(() => this.successMessage = '', 4000);
      },
      error: () => {
        this.errorMessage = 'Registration failed. Please try again.';
        this.successMessage = '';
      }
    });
  }

  resetForm(): void {
    this.newPatient = { name: '', gender: 'Male', age: 0, phoneNumber: '' };
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    this.errorMessage = '';
    if (!this.showForm) { this.resetForm(); }
  }
}
