package com.opd.config;

import com.opd.model.User;
import com.opd.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedDefaultUsers(UserRepository userRepository) {
        return args -> {
            if (userRepository.findByEmail("patient@opd.com").isEmpty()) {
                userRepository.save(new User("OPD Patient", "patient@opd.com", "patient123", "PATIENT"));
            }
            if (userRepository.findByEmail("doctor@opd.com").isEmpty()) {
                userRepository.save(new User("Dr. Sharma", "doctor@opd.com", "opd123", "DOCTOR"));
            }
        };
    }
}
