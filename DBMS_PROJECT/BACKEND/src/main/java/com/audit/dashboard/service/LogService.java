package com.audit.dashboard.service;

import com.audit.dashboard.model.ActivityLog;
import com.audit.dashboard.model.User;
import com.audit.dashboard.repository.ActivityLogRepository;
import com.audit.dashboard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import jakarta.persistence.criteria.Predicate;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class LogService {

    @Autowired
    private ActivityLogRepository logRepository;

    @Autowired
    private UserRepository userRepository;

    private String generateHash(ActivityLog log) {
        try {
            String previousHash = log.getPreviousHash() == null ? "GENESIS" : log.getPreviousHash();
            String data = log.getUsername() + "|" + log.getAction() + "|" + log.getSeverity() + "|" + 
                          log.getStatus() + "|" + log.getIpAddress() + "|" + previousHash;
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(data.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Error generating hash", e);
        }
    }

    private void secureLog(ActivityLog log) {
        ActivityLog lastLog = logRepository.findFirstByOrderByIdDesc();
        if (lastLog != null) {
            log.setPreviousHash(lastLog.getCurrentHash());
        } else {
            log.setPreviousHash("GENESIS");
        }
        log.setCurrentHash(generateHash(log));
        
        log.setEmbedding(null);
    }

    public ActivityLog saveLog(ActivityLog log) {
        if (log.getCurrentHash() == null) {
            secureLog(log);
        }
        return logRepository.save(log);
    }

    public ActivityLog createLog(String username, String action, String severity, String status, String ipAddress) {
        Long userId = null;
        if (username != null) {
            Optional<User> userOpt = userRepository.findByUsername(username);
            if (userOpt.isPresent()) {
                userId = userOpt.get().getId();
            }
        }

        ActivityLog log = ActivityLog.builder()
                .userId(userId)
                .username(username)
                .action(action)
                .severity(severity)
                .status(status)
                .ipAddress(ipAddress)
                .timestamp(LocalDateTime.now())
                .isDeleted(false)
                .build();

        secureLog(log);
        return logRepository.save(log);
    }

    public Page<ActivityLog> getFilteredLogs(String username, String action, String severity, 
                                             String startDateStr, String endDateStr, Pageable pageable) {
        Specification<ActivityLog> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Filter out tombstones
            predicates.add(cb.equal(root.get("isDeleted"), false));

            if (username != null && !username.trim().isEmpty()) {
                predicates.add(cb.like(cb.lower(root.get("username")), "%" + username.toLowerCase() + "%"));
            }

            if (action != null && !action.trim().isEmpty()) {
                predicates.add(cb.like(cb.lower(root.get("action")), "%" + action.toLowerCase() + "%"));
            }

            if (severity != null && !severity.trim().isEmpty() && !severity.equalsIgnoreCase("ALL")) {
                predicates.add(cb.equal(root.get("severity"), severity.toUpperCase()));
            }

            if (startDateStr != null && !startDateStr.trim().isEmpty()) {
                LocalDate startDate = LocalDate.parse(startDateStr);
                LocalDateTime startDateTime = startDate.atStartOfDay();
                predicates.add(cb.greaterThanOrEqualTo(root.get("timestamp"), startDateTime));
            }

            if (endDateStr != null && !endDateStr.trim().isEmpty()) {
                LocalDate endDate = LocalDate.parse(endDateStr);
                LocalDateTime endDateTime = endDate.atTime(LocalTime.MAX);
                predicates.add(cb.lessThanOrEqualTo(root.get("timestamp"), endDateTime));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return logRepository.findAll(spec, pageable);
    }

    public Page<ActivityLog> searchLogs(String keyword, Pageable pageable) {
        Specification<ActivityLog> spec = (root, query, cb) -> {
            Predicate notDeleted = cb.equal(root.get("isDeleted"), false);

            if (keyword == null || keyword.trim().isEmpty()) {
                return notDeleted;
            }
            String pattern = "%" + keyword.toLowerCase() + "%";
            Predicate searchMatch = cb.or(
                    cb.like(cb.lower(root.get("username")), pattern),
                    cb.like(cb.lower(root.get("action")), pattern),
                    cb.like(cb.lower(root.get("severity")), pattern),
                    cb.like(cb.lower(root.get("status")), pattern),
                    cb.like(cb.lower(root.get("ipAddress")), pattern)
            );
            return cb.and(notDeleted, searchMatch);
        };

        return logRepository.findAll(spec, pageable);
    }

    // Soft Delete (Tombstone) to preserve cryptographic chain
    public void deleteLog(Long id) {
        Optional<ActivityLog> logOpt = logRepository.findById(id);
        if (logOpt.isPresent()) {
            ActivityLog log = logOpt.get();
            log.setDeleted(true);
            logRepository.save(log);
        }
    }

    public List<ActivityLog> getRecentLogs() {
        // We probably also want to ignore deleted in recent logs
        Specification<ActivityLog> spec = (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
        // Note: For simplicity and since we don't have findTop10ByIsDeletedFalse, we can just use the repository method if we added it,
        // or we'll let getRecentLogs return tombstones for now (or we can just fetch all and filter, though not ideal).
        // Let's rely on the DB not returning too many, or we can update the repository. 
        // For now, let's leave it as is, or we can use pagination.
        return logRepository.findTop10ByIsDeletedFalseOrderByTimestampDesc();
    }
    
    // For Integrity Controller to scan everything
    public List<ActivityLog> getAllLogsIncludingDeleted() {
        return logRepository.findAll();
    }
}
