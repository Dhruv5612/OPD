-- ═══════════════════════════════════════════
-- OPD Module — MySQL Database Setup
-- ═══════════════════════════════════════════

-- Create the database (if not auto-created by Spring Boot)
CREATE DATABASE IF NOT EXISTS opd_db;
USE opd_db;

-- The tables are auto-created by JPA/Hibernate (ddl-auto=update),
-- but here are the schemas for reference:

-- ── Patients ──────────────────────────────
-- CREATE TABLE patients (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(255) NOT NULL,
--     gender VARCHAR(50) NOT NULL,
--     age INT NOT NULL,
--     phone_number VARCHAR(20) NOT NULL,
--     created_at DATETIME
-- );

-- ── Appointments ──────────────────────────
-- CREATE TABLE appointments (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     patient_id BIGINT NOT NULL,
--     doctor_name VARCHAR(255) NOT NULL,
--     appointment_date DATE NOT NULL,
--     appointment_time TIME NOT NULL,
--     status VARCHAR(50) NOT NULL DEFAULT 'BOOKED',
--     created_at DATETIME,
--     FOREIGN KEY (patient_id) REFERENCES patients(id)
-- );

-- ── Consultations ─────────────────────────
-- CREATE TABLE consultations (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     appointment_id BIGINT NOT NULL UNIQUE,
--     blood_pressure VARCHAR(50),
--     temperature VARCHAR(50),
--     notes TEXT,
--     completed BOOLEAN DEFAULT FALSE,
--     completed_at DATETIME,
--     FOREIGN KEY (appointment_id) REFERENCES appointments(id)
-- );

-- ═══ Sample Data (Optional) ═══════════════

INSERT INTO patients (name, gender, age, phone_number, created_at) VALUES
('Rahul Verma', 'Male', 35, '9876543210', NOW()),
('Priya Sharma', 'Female', 28, '9876543211', NOW()),
('Anil Kumar', 'Male', 52, '9876543212', NOW()),
('Sneha Patel', 'Female', 41, '9876543213', NOW()),
('Deepak Singh', 'Male', 60, '9876543214', NOW());

INSERT INTO appointments (patient_id, doctor_name, appointment_date, appointment_time, status, created_at) VALUES
(1, 'Dr. Sharma', CURDATE(), '09:00:00', 'BOOKED', NOW()),
(2, 'Dr. Patel', CURDATE(), '09:30:00', 'BOOKED', NOW()),
(3, 'Dr. Gupta', CURDATE(), '10:00:00', 'BOOKED', NOW()),
(4, 'Dr. Kumar', CURDATE(), '10:30:00', 'BOOKED', NOW()),
(5, 'Dr. Singh', CURDATE(), '11:00:00', 'BOOKED', NOW());
