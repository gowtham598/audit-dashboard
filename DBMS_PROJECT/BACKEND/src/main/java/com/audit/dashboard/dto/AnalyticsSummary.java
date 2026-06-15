package com.audit.dashboard.dto;

import java.util.Map;

public class AnalyticsSummary {
    private long totalLogs;
    private long failedLogins;
    private long activeUsers;
    private long errorCount;
    private Map<String, Long> severityCounts;
    private Map<String, Long> statusCounts;

    // Default Constructor
    public AnalyticsSummary() {}

    // All-Args Constructor
    public AnalyticsSummary(long totalLogs, long failedLogins, long activeUsers, long errorCount, Map<String, Long> severityCounts, Map<String, Long> statusCounts) {
        this.totalLogs = totalLogs;
        this.failedLogins = failedLogins;
        this.activeUsers = activeUsers;
        this.errorCount = errorCount;
        this.severityCounts = severityCounts;
        this.statusCounts = statusCounts;
    }

    // Getters and Setters
    public long getTotalLogs() {
        return totalLogs;
    }

    public void setTotalLogs(long totalLogs) {
        this.totalLogs = totalLogs;
    }

    public long getFailedLogins() {
        return failedLogins;
    }

    public void setFailedLogins(long failedLogins) {
        this.failedLogins = failedLogins;
    }

    public long getActiveUsers() {
        return activeUsers;
    }

    public void setActiveUsers(long activeUsers) {
        this.activeUsers = activeUsers;
    }

    public long getErrorCount() {
        return errorCount;
    }

    public void setErrorCount(long errorCount) {
        this.errorCount = errorCount;
    }

    public Map<String, Long> getSeverityCounts() {
        return severityCounts;
    }

    public void setSeverityCounts(Map<String, Long> severityCounts) {
        this.severityCounts = severityCounts;
    }

    public Map<String, Long> getStatusCounts() {
        return statusCounts;
    }

    public void setStatusCounts(Map<String, Long> statusCounts) {
        this.statusCounts = statusCounts;
    }

    // Custom Builder Pattern
    public static AnalyticsSummaryBuilder builder() {
        return new AnalyticsSummaryBuilder();
    }

    public static class AnalyticsSummaryBuilder {
        private long totalLogs;
        private long failedLogins;
        private long activeUsers;
        private long errorCount;
        private Map<String, Long> severityCounts;
        private Map<String, Long> statusCounts;

        public AnalyticsSummaryBuilder totalLogs(long totalLogs) {
            this.totalLogs = totalLogs;
            return this;
        }

        public AnalyticsSummaryBuilder failedLogins(long failedLogins) {
            this.failedLogins = failedLogins;
            return this;
        }

        public AnalyticsSummaryBuilder activeUsers(long activeUsers) {
            this.activeUsers = activeUsers;
            return this;
        }

        public AnalyticsSummaryBuilder errorCount(long errorCount) {
            this.errorCount = errorCount;
            return this;
        }

        public AnalyticsSummaryBuilder severityCounts(Map<String, Long> severityCounts) {
            this.severityCounts = severityCounts;
            return this;
        }

        public AnalyticsSummaryBuilder statusCounts(Map<String, Long> statusCounts) {
            this.statusCounts = statusCounts;
            return this;
        }

        public AnalyticsSummary build() {
            return new AnalyticsSummary(totalLogs, failedLogins, activeUsers, errorCount, severityCounts, statusCounts);
        }
    }
}
