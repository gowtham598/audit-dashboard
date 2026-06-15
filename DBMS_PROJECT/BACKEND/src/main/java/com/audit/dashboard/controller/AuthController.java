package com.audit.dashboard.controller;

import com.audit.dashboard.dto.AuthResponse;
import com.audit.dashboard.dto.ApiMessage;
import com.audit.dashboard.dto.LoginRequest;
import com.audit.dashboard.dto.RegisterRequest;
import com.audit.dashboard.model.User;
import com.audit.dashboard.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    private String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        return ip;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest request, HttpServletRequest servletRequest) {
        try {
            User user = authService.register(request, getClientIp(servletRequest));
            return ResponseEntity.status(201).body(Map.of(
                    "message", "User registered successfully",
                    "username", user.getUsername(),
                    "email", user.getEmail(),
                    "id", user.getId()
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new ApiMessage(e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest request, HttpServletRequest servletRequest) {
        try {
            AuthResponse response = authService.login(request, getClientIp(servletRequest));
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new ApiMessage(e.getMessage()));
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser(HttpServletRequest servletRequest) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = "unknown";
        if (auth != null && auth.isAuthenticated()) {
            username = auth.getName();
        }
        authService.logout(username, getClientIp(servletRequest));
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok(new ApiMessage("Logged out successfully"));
    }
}
