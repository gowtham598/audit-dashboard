package com.audit.dashboard.service;

import com.audit.dashboard.dto.AnalyticsSummary;
import com.audit.dashboard.repository.ActivityLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AnalyticsService {

    @Autowired
    private ActivityLogRepository logRepository;

    public AnalyticsSummary getAnalyticsSummary() {
        long totalLogs = logRepository.countByIsDeletedFalse();
        long failedLogins = logRepository.countByActionAndStatusAndIsDeletedFalse("LOGIN_FAILED", "FAILED");
        long activeUsers = logRepository.countDistinctUsernames();
        long errorCount = logRepository.countByStatusAndIsDeletedFalse("FAILED");

        // Fetch severity groupings
        List<Object[]> severityResults = logRepository.countBySeverityGroup();
        Map<String, Long> severityCounts = new HashMap<>();
        // Set default 0 values for key severities so they always appear in response
        severityCounts.put("LOW", 0L);
        severityCounts.put("MEDIUM", 0L);
        severityCounts.put("HIGH", 0L);
        for (Object[] result : severityResults) {
            if (result[0] != null) {
                severityCounts.put(result[0].toString().toUpperCase(), (Long) result[1]);
            }
        }

        // Fetch status groupings
        List<Object[]> statusResults = logRepository.countByStatusGroup();
        Map<String, Long> statusCounts = new HashMap<>();
        statusCounts.put("SUCCESS", 0L);
        statusCounts.put("FAILED", 0L);
        for (Object[] result : statusResults) {
            if (result[0] != null) {
                statusCounts.put(result[0].toString().toUpperCase(), (Long) result[1]);
            }
        }

        return AnalyticsSummary.builder()
                .totalLogs(totalLogs)
                .failedLogins(failedLogins)
                .activeUsers(activeUsers)
                .errorCount(errorCount)
                .severityCounts(severityCounts)
                .statusCounts(statusCounts)
                .build();
    }
}
