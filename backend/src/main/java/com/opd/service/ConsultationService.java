package com.opd.service;

import com.opd.dto.ConsultationRequest;
import com.opd.model.Appointment;
import com.opd.model.Consultation;
import com.opd.repository.AppointmentRepository;
import com.opd.repository.ConsultationRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ConsultationService {

    private final ConsultationRepository consultationRepository;
    private final AppointmentRepository appointmentRepository;

    public ConsultationService(ConsultationRepository consultationRepository,
                               AppointmentRepository appointmentRepository) {
        this.consultationRepository = consultationRepository;
        this.appointmentRepository = appointmentRepository;
    }

    public Consultation saveConsultation(ConsultationRequest request) {
        Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                .orElseThrow(() -> new RuntimeException("Appointment not found with ID: " + request.getAppointmentId()));

        // Update existing or create new consultation
        Optional<Consultation> existing = consultationRepository.findByAppointmentId(request.getAppointmentId());
        Consultation consultation = existing.orElse(new Consultation());

        consultation.setAppointment(appointment);
        consultation.setBloodPressure(request.getBloodPressure());
        consultation.setTemperature(request.getTemperature());
        consultation.setNotes(request.getNotes());

        return consultationRepository.save(consultation);
    }

    public Consultation markComplete(Long consultationId) {
        Consultation consultation = consultationRepository.findById(consultationId)
                .orElseThrow(() -> new RuntimeException("Consultation not found with ID: " + consultationId));

        consultation.setCompleted(true);
        consultation.setCompletedAt(LocalDateTime.now());

        // Also update the appointment status to COMPLETED
        Appointment appointment = consultation.getAppointment();
        appointment.setStatus("COMPLETED");
        appointmentRepository.save(appointment);

        return consultationRepository.save(consultation);
    }

    public List<Consultation> getCompletedConsultationsByPatient(Long patientId) {
        return consultationRepository.findCompletedByPatientId(patientId);
    }

    public Optional<Consultation> getConsultationByAppointment(Long appointmentId) {
        return consultationRepository.findByAppointmentId(appointmentId);
    }
}
