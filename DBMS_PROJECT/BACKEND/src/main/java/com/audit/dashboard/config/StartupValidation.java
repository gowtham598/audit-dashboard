package com.audit.dashboard.config;

import com.audit.dashboard.repository.ActivityLogRepository;
import com.audit.dashboard.repository.UserRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
public class StartupValidation implements ApplicationRunner {

    private final UserRepository userRepository;
    private final ActivityLogRepository activityLogRepository;

    @PersistenceContext
    private EntityManager entityManager;

    public StartupValidation(UserRepository userRepository, ActivityLogRepository activityLogRepository) {
        this.userRepository = userRepository;
        this.activityLogRepository = activityLogRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        entityManager.createNativeQuery("select 1").getSingleResult();
        userRepository.count();
        activityLogRepository.count();
    }
}
