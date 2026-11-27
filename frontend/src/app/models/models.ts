export interface Patient {
  id?: number;
  name: string;
  gender: string;
  age: number;
  phoneNumber: string;
  createdAt?: string;
}

export interface Appointment {
  id?: number;
  patient: Patient;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
  createdAt?: string;
}

export interface AppointmentRequest {
  patientId: number;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
}

export interface Consultation {
  id?: number;
  appointment: Appointment;
  bloodPressure: string;
  temperature: string;
  notes: string;
  completed: boolean;
  completedAt?: string;
}

export interface ConsultationRequest {
  appointmentId: number;
  bloodPressure: string;
  temperature: string;
  notes: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  role?: 'PATIENT' | 'DOCTOR';
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface GeneratedCredentials {
  name: string;
  email: string;
  password: string;
  role: string;
}
