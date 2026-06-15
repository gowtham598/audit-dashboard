package com.audit.dashboard.dto;

public class LogRequest {
    private String action;
    private String severity;
    private String status;
    private String ipAddress;
    private String username; // Optional context

    // Default Constructor
    public LogRequest() {}

    // All-Args Constructor
    public LogRequest(String action, String severity, String status, String ipAddress, String username) {
        this.action = action;
        this.severity = severity;
        this.status = status;
        this.ipAddress = ipAddress;
        this.username = username;
    }

    // Getters and Setters
    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getIpAddress() {
        return ipAddress;
    }

    public void setIpAddress(String ipAddress) {
        this.ipAddress = ipAddress;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
}
