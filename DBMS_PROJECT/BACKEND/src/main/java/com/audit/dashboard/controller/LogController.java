package com.audit.dashboard.controller;

import com.audit.dashboard.dto.LogRequest;
import com.audit.dashboard.dto.ApiMessage;
import com.audit.dashboard.model.ActivityLog;
import com.audit.dashboard.service.LogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/logs")
public class LogController {

    @Autowired
    private LogService logService;

    private String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        return ip;
    }

    @GetMapping
    public ResponseEntity<Page<ActivityLog>> getLogs(
            @RequestParam(required = false) String username,
            @RequestParam(required = false) String action,
            @RequestParam(required = false) String severity,
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "timestamp") String sortBy,
            @RequestParam(defaultValue = "DESC") String direction
    ) {
        Sort sort = direction.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<ActivityLog> logs = logService.getFilteredLogs(username, action, severity, startDate, endDate, pageable);
        return ResponseEntity.ok(logs);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<ActivityLog>> searchLogs(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("timestamp").descending());
        Page<ActivityLog> logs = logService.searchLogs(keyword, pageable);
        return ResponseEntity.ok(logs);
    }

    @GetMapping("/recent")
    public ResponseEntity<List<ActivityLog>> getRecentLogs() {
        return ResponseEntity.ok(logService.getRecentLogs());
    }

    @PostMapping
    public ResponseEntity<ActivityLog> createLog(@RequestBody LogRequest request, HttpServletRequest servletRequest) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = request.getUsername();
        if ((username == null || username.isEmpty()) && auth != null && auth.isAuthenticated()) {
            username = auth.getName();
        }

        String ip = request.getIpAddress();
        if (ip == null || ip.isEmpty()) {
            ip = getClientIp(servletRequest);
        }

        ActivityLog log = logService.createLog(
                username,
                request.getAction(),
                request.getSeverity(),
                request.getStatus(),
                ip
        );
        return ResponseEntity.ok(log);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteLog(@PathVariable Long id) {
        try {
            logService.deleteLog(id);
            return ResponseEntity.ok(new ApiMessage("Log deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiMessage("Error deleting log: " + e.getMessage()));
        }
    }
}
