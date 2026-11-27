import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Patient,
  Appointment,
  AppointmentRequest,
  Consultation,
  ConsultationRequest,
  LoginRequest,
  AuthUser,
  GeneratedCredentials
} from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  // ── Patient APIs ──────────────────────────────────

  registerPatient(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>(`${this.baseUrl}/patients`, patient);
  }

  getAllPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${this.baseUrl}/patients`);
  }

  searchPatients(keyword: string): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${this.baseUrl}/patients/search`, {
      params: { keyword }
    });
  }

  getPatientById(id: number): Observable<Patient> {
    return this.http.get<Patient>(`${this.baseUrl}/patients/${id}`);
  }

  // ── Appointment APIs ──────────────────────────────

  bookAppointment(request: AppointmentRequest): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.baseUrl}/appointments`, request);
  }

  getAllAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.baseUrl}/appointments`);
  }

  getTodayAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.baseUrl}/appointments/today`);
  }

  getAppointmentsByPatient(patientId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.baseUrl}/appointments/patient/${patientId}`);
  }

  // ── Consultation APIs ─────────────────────────────

  saveConsultation(request: ConsultationRequest): Observable<Consultation> {
    return this.http.post<Consultation>(`${this.baseUrl}/consultations`, request);
  }

  markComplete(id: number): Observable<Consultation> {
    return this.http.put<Consultation>(`${this.baseUrl}/consultations/${id}/complete`, {});
  }

  getCompletedConsultations(patientId: number): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.baseUrl}/consultations/patient/${patientId}`);
  }

  getConsultationByAppointment(appointmentId: number): Observable<Consultation | null> {
    return this.http.get<Consultation | null>(`${this.baseUrl}/consultations/appointment/${appointmentId}`);
  }

  // ── Auth APIs ─────────────────────────────────────

  login(request: LoginRequest): Observable<AuthUser> {
    return this.http.post<AuthUser>(`${this.baseUrl}/auth/login`, request);
  }

  generateCredentials(role: 'PATIENT' | 'DOCTOR'): Observable<GeneratedCredentials> {
    return this.http.post<GeneratedCredentials>(`${this.baseUrl}/auth/generate`, {}, {
      params: { role }
    });
  }
}
