package com.audit.dashboard.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "activity_logs", indexes = {
    @Index(name = "idx_log_timestamp", columnList = "timestamp DESC"),
    @Index(name = "idx_log_username", columnList = "username"),
    @Index(name = "idx_log_severity", columnList = "severity"),
    @Index(name = "idx_log_action", columnList = "action")
})
public class ActivityLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    @Column(length = 50)
    private String username;

    @Column(nullable = false)
    private String action;

    @Column(nullable = false, length = 20)
    private String severity; // LOW, MEDIUM, HIGH

    @Column(nullable = false, length = 20)
    private String status; // SUCCESS, FAILED

    @Column(name = "ip_address", length = 45)
    private String ipAddress;

    @Column(nullable = false, updatable = false)
    private LocalDateTime timestamp;

    @Column(name = "current_hash", length = 64)
    private String currentHash;

    @Column(name = "previous_hash", length = 64)
    private String previousHash;

    @Column(name = "is_deleted", nullable = false)
    private boolean isDeleted = false;

    @Column(columnDefinition = "TEXT")
    private String embedding; // JSON array string of vector

    @PrePersist
    protected void onCreate() {
        if (timestamp == null) {
            timestamp = LocalDateTime.now();
        }
    }

    public ActivityLog() {}

    public ActivityLog(Long id, Long userId, String username, String action, String severity, String status, String ipAddress, LocalDateTime timestamp, String currentHash, String previousHash, boolean isDeleted, String embedding) {
        this.id = id;
        this.userId = userId;
        this.username = username;
        this.action = action;
        this.severity = severity;
        this.status = status;
        this.ipAddress = ipAddress;
        this.timestamp = timestamp;
        this.currentHash = currentHash;
        this.previousHash = previousHash;
        this.isDeleted = isDeleted;
        this.embedding = embedding;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    public String getCurrentHash() { return currentHash; }
    public void setCurrentHash(String currentHash) { this.currentHash = currentHash; }
    public String getPreviousHash() { return previousHash; }
    public void setPreviousHash(String previousHash) { this.previousHash = previousHash; }
    public boolean isDeleted() { return isDeleted; }
    public void setDeleted(boolean deleted) { isDeleted = deleted; }
    public String getEmbedding() { return embedding; }
    public void setEmbedding(String embedding) { this.embedding = embedding; }

    public static ActivityLogBuilder builder() {
        return new ActivityLogBuilder();
    }

    public static class ActivityLogBuilder {
        private Long id;
        private Long userId;
        private String username;
        private String action;
        private String severity;
        private String status;
        private String ipAddress;
        private LocalDateTime timestamp;
        private String currentHash;
        private String previousHash;
        private boolean isDeleted = false;
        private String embedding;

        public ActivityLogBuilder id(Long id) { this.id = id; return this; }
        public ActivityLogBuilder userId(Long userId) { this.userId = userId; return this; }
        public ActivityLogBuilder username(String username) { this.username = username; return this; }
        public ActivityLogBuilder action(String action) { this.action = action; return this; }
        public ActivityLogBuilder severity(String severity) { this.severity = severity; return this; }
        public ActivityLogBuilder status(String status) { this.status = status; return this; }
        public ActivityLogBuilder ipAddress(String ipAddress) { this.ipAddress = ipAddress; return this; }
        public ActivityLogBuilder timestamp(LocalDateTime timestamp) { this.timestamp = timestamp; return this; }
        public ActivityLogBuilder currentHash(String currentHash) { this.currentHash = currentHash; return this; }
        public ActivityLogBuilder previousHash(String previousHash) { this.previousHash = previousHash; return this; }
        public ActivityLogBuilder isDeleted(boolean isDeleted) { this.isDeleted = isDeleted; return this; }
        public ActivityLogBuilder embedding(String embedding) { this.embedding = embedding; return this; }

        public ActivityLog build() {
            return new ActivityLog(id, userId, username, action, severity, status, ipAddress, timestamp, currentHash, previousHash, isDeleted, embedding);
        }
    }
}
