package com.opd.controller;

import com.opd.dto.ConsultationRequest;
import com.opd.model.Consultation;
import com.opd.service.ConsultationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/consultations")
@CrossOrigin(origins = "*")
public class ConsultationController {

    private final ConsultationService consultationService;

    public ConsultationController(ConsultationService consultationService) {
        this.consultationService = consultationService;
    }

    /** POST /api/consultations — Save consultation (create or update) */
    @PostMapping
    public ResponseEntity<Consultation> saveConsultation(@RequestBody ConsultationRequest request) {
        return ResponseEntity.ok(consultationService.saveConsultation(request));
    }

    /** PUT /api/consultations/{id}/complete — Mark consultation as complete */
    @PutMapping("/{id}/complete")
    public ResponseEntity<Consultation> markComplete(@PathVariable Long id) {
        return ResponseEntity.ok(consultationService.markComplete(id));
    }

    /** GET /api/consultations/patient/{patientId} — Get completed consultations for a patient */
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Consultation>> getCompletedConsultations(@PathVariable Long patientId) {
        return ResponseEntity.ok(consultationService.getCompletedConsultationsByPatient(patientId));
    }

    /** GET /api/consultations/appointment/{appointmentId} — Get consultation by appointment */
    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<Consultation> getByAppointment(@PathVariable Long appointmentId) {
        return consultationService.getConsultationByAppointment(appointmentId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
