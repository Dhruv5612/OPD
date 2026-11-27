# OPD Mini-Module

A functional **Outpatient Department** demo covering Patient Registration, Appointment Booking, and Doctor Consultation Summary.

> **Tech Stack:** Spring Boot 3.2 + JPA · Angular 17 · MySQL · Bootstrap 5

---

## 📁 Project Structure

```
OPD/
├── backend/                    ← Spring Boot REST API
│   ├── pom.xml
│   └── src/main/java/com/opd/
│       ├── OpdApplication.java
│       ├── model/              ← JPA Entities (Patient, Appointment, Consultation)
│       ├── dto/                ← Request DTOs
│       ├── repository/         ← Spring Data JPA Repositories
│       ├── service/            ← Business Logic
│       ├── controller/         ← REST Controllers
│       └── config/             ← CORS & Exception Handling
├── frontend/                   ← Angular 17 SPA
│   ├── package.json
│   └── src/app/
│       ├── patients/           ← Patient Register/List screen
│       ├── appointments/       ← Appointment Book/List screen
│       ├── consultations/      ← Consultation Form screen
│       ├── services/           ← HTTP API Service
│       └── models/             ← TypeScript interfaces
└── database/
    └── init.sql                ← Optional seed data
```

---

## 🚀 Prerequisites

| Tool   | Version  | Purpose              |
|--------|----------|----------------------|
| JDK    | 17+      | Spring Boot backend  |
| Maven  | 3.8+     | Build backend        |
| Node   | 18+      | Angular frontend     |
| MySQL  | 8.0+     | Database             |

---

## ⚡ Quick Start

### 1. Database Setup

```sql
CREATE DATABASE IF NOT EXISTS opd_db;
```

> **Or** run `database/init.sql` to also insert sample data.

Update credentials in `backend/src/main/resources/application.properties` if yours differ from `root/root`.

### 2. Start Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs at **http://localhost:8080**

### 3. Start Frontend

```bash
cd frontend
npm install        # first time only
ng serve
```

Frontend runs at **http://localhost:4200**

---

## 🔌 REST API Reference

### Patients — `/api/patients`

| Method | Endpoint                   | Description              |
|--------|----------------------------|--------------------------|
| POST   | `/api/patients`            | Register new patient     |
| GET    | `/api/patients`            | List all patients        |
| GET    | `/api/patients/{id}`       | Get patient by ID        |
| GET    | `/api/patients/search?keyword=` | Search by name/phone |

### Appointments — `/api/appointments`

| Method | Endpoint                            | Description                |
|--------|-------------------------------------|----------------------------|
| POST   | `/api/appointments`                 | Book new appointment       |
| GET    | `/api/appointments`                 | List all appointments      |
| GET    | `/api/appointments/today`           | List today's appointments  |
| GET    | `/api/appointments/patient/{id}`    | Get by patient             |

### Consultations — `/api/consultations`

| Method | Endpoint                                 | Description                       |
|--------|------------------------------------------|-----------------------------------|
| POST   | `/api/consultations`                     | Save consultation (create/update) |
| PUT    | `/api/consultations/{id}/complete`       | Mark as complete                  |
| GET    | `/api/consultations/patient/{patientId}` | Completed consultations by patient|
| GET    | `/api/consultations/appointment/{id}`    | Get by appointment                |

---

## 🖥️ Screens

### 1. Patient Register / List
- Form: name, gender, age, phone number
- Table with all patients
- Search bar (by name or phone)

### 2. Appointment Book / List
- Select patient → doctor → date/time → Book
- Toggle between today's and all appointments
- Status badges (BOOKED / COMPLETED)

### 3. Consultation Form
- Select a booked appointment from today's list
- Enter vitals: Blood Pressure, Temperature
- Write doctor's notes
- Save → Mark Complete
- View completed consultations per patient

---

## 🔄 Data Flow

```
Patient Registration
        │
        ▼
Appointment Booking (links to patient)
        │
        ▼
Consultation Entry (links to appointment)
        │
        ▼
Mark Complete → appointment status → COMPLETED
```

---

## 📂 Key Design Decisions

1. **No Lombok** — explicit getters/setters for clarity in a demo
2. **DDL-Auto = update** — Hibernate creates/updates tables automatically
3. **CORS enabled** — backend at :8080, frontend at :4200
4. **Standalone Angular components** — Angular 17 modern approach
5. **Bootstrap 5 via CDN** — fast, clean styling without npm overhead
6. **Global Exception Handler** — consistent error responses

---

## 🧪 Sample API Calls (cURL)

```bash
# Register a patient
curl -X POST http://localhost:8080/api/patients \
  -H "Content-Type: application/json" \
  -d '{"name":"Ravi Kumar","gender":"Male","age":30,"phoneNumber":"9999999999"}'

# Book an appointment
curl -X POST http://localhost:8080/api/appointments \
  -H "Content-Type: application/json" \
  -d '{"patientId":1,"doctorName":"Dr. Sharma","appointmentDate":"2026-11-27","appointmentTime":"10:00"}'

# Save consultation
curl -X POST http://localhost:8080/api/consultations \
  -H "Content-Type: application/json" \
  -d '{"appointmentId":1,"bloodPressure":"120/80","temperature":"98.6","notes":"Patient stable"}'

# Mark complete
curl -X PUT http://localhost:8080/api/consultations/1/complete
```
