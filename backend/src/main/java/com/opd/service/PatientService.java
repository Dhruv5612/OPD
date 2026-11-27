package com.opd.service;

import com.opd.model.Patient;
import com.opd.repository.PatientRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public Patient registerPatient(Patient patient) {
        if (patient == null) {
            throw new IllegalArgumentException("Patient is required");
        }
        return patientRepository.save(patient);
    }

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    public Optional<Patient> getPatientById(Long id) {
        if (id == null) {
            return Optional.empty();
        }
        return patientRepository.findById(id);
    }

    public List<Patient> searchPatients(String keyword) {
        return patientRepository.searchByNameOrPhone(keyword);
    }
}
