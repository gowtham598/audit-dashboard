package com.audit.dashboard.controller;

import com.audit.dashboard.repository.ActivityLogRepository;
import com.audit.dashboard.repository.UserRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/health")
public class HealthController {

    private final UserRepository userRepository;
    private final ActivityLogRepository activityLogRepository;

    @PersistenceContext
    private EntityManager entityManager;

    public HealthController(UserRepository userRepository, ActivityLogRepository activityLogRepository) {
        this.userRepository = userRepository;
        this.activityLogRepository = activityLogRepository;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> health() {
        Object database = entityManager.createNativeQuery("select current_database()").getSingleResult();

        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "database", database,
                "entityManagerFactory", "UP",
                "usersRepository", userRepository.count(),
                "activityLogsRepository", activityLogRepository.count()
        ));
    }
}
