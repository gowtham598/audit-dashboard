package com.audit.dashboard.service;

import com.audit.dashboard.dto.AuthResponse;
import com.audit.dashboard.dto.LoginRequest;
import com.audit.dashboard.dto.RegisterRequest;
import com.audit.dashboard.model.Role;
import com.audit.dashboard.model.User;
import com.audit.dashboard.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserService userService;

    @Autowired
    private LogService logService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    public User register(RegisterRequest request, String ipAddress) {
        if (userService.existsByUsername(request.getUsername())) {
            logService.createLog(request.getUsername(), "REGISTER_FAILED", "MEDIUM", "FAILED", ipAddress);
            throw new RuntimeException("Username is already taken");
        }

        if (userService.existsByEmail(request.getEmail())) {
            logService.createLog(request.getUsername(), "REGISTER_FAILED", "MEDIUM", "FAILED", ipAddress);
            throw new RuntimeException("Email is already in use");
        }

        // Convert role string to Enum
        Role userRole = Role.USER;
        if (request.getRole() != null) {
            try {
                userRole = Role.valueOf(request.getRole().toUpperCase());
            } catch (IllegalArgumentException e) {
                // Default to USER
            }
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(userRole)
                .build();

        User savedUser = userService.saveUser(user);
        logService.createLog(savedUser.getUsername(), "USER_REGISTERED", "LOW", "SUCCESS", ipAddress);
        return savedUser;
    }

    public AuthResponse login(LoginRequest request, String ipAddress) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsername(),
                            request.getPassword()
                    )
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = tokenProvider.generateToken(authentication);

            Optional<User> userOpt = userService.findByUsername(request.getUsername());
            String role = "USER";
            if (userOpt.isPresent()) {
                role = userOpt.get().getRole().name();
            }

            logService.createLog(request.getUsername(), "USER_LOGIN", "LOW", "SUCCESS", ipAddress);

            return new AuthResponse(jwt, request.getUsername(), role);
        } catch (Exception e) {
            logService.createLog(request.getUsername(), "LOGIN_FAILED", "HIGH", "FAILED", ipAddress);
            throw new RuntimeException("Invalid username or password");
        }
    }

    public void logout(String username, String ipAddress) {
        logService.createLog(username, "USER_LOGOUT", "LOW", "SUCCESS", ipAddress);
    }
}
