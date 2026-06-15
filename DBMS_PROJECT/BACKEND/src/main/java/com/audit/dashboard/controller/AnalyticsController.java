package com.audit.dashboard.controller;

import com.audit.dashboard.dto.AnalyticsSummary;
import com.audit.dashboard.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/summary")
    public ResponseEntity<AnalyticsSummary> getSummary() {
        AnalyticsSummary summary = analyticsService.getAnalyticsSummary();
        return ResponseEntity.ok(summary);
    }
}
