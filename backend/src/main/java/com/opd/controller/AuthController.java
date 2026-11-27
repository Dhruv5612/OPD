package com.opd.controller;

import com.opd.dto.LoginRequest;
import com.opd.model.User;
import com.opd.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /** POST /api/auth/login — Email/password login with optional role check */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (request.getEmail() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email and password are required"));
        }

        return userRepository.findByEmail(request.getEmail().trim())
                .filter(user -> user.getPassword().equals(request.getPassword()))
                .filter(user -> request.getRole() == null || request.getRole().isBlank()
                        || user.getRole().equalsIgnoreCase(request.getRole()))
                .<ResponseEntity<?>>map(user -> ResponseEntity.ok(Map.of(
                        "id", user.getId(),
                        "name", user.getName(),
                        "email", user.getEmail(),
                        "role", user.getRole())))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("error", "Invalid email, password, or portal role")));
    }

    /**
     * POST /api/auth/generate?role=PATIENT|DOCTOR — Generate and save a new demo
     * account
     */
    @PostMapping("/generate")
    public ResponseEntity<?> generateCredentials(@RequestParam(defaultValue = "PATIENT") String role) {
        String normalizedRole = "DOCTOR".equalsIgnoreCase(role) ? "DOCTOR" : "PATIENT";
        String suffix = UUID.randomUUID().toString().substring(0, 6);

        String email;
        String password;
        String name;

        if ("DOCTOR".equals(normalizedRole)) {
            email = "doctor." + suffix + "@opd.local";
            password = "Doc@" + suffix;
            name = "Dr. Demo (" + suffix + ")";
        } else {
            email = "patient." + suffix + "@opd.local";
            password = "Pat@" + suffix;
            name = "Patient Demo (" + suffix + ")";
        }

        User user = new User(name, email, password, normalizedRole);
        userRepository.save(user);

        return ResponseEntity.ok(Map.of(
                "name", user.getName(),
                "email", email,
                "password", password,
                "role", normalizedRole));
    }
}
