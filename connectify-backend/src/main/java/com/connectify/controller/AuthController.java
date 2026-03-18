package com.connectify.controller;

import com.connectify.dto.request.LoginRequest;
import com.connectify.dto.request.SignupRequest;
import com.connectify.dto.response.ApiResponse;
import com.connectify.dto.response.AuthResponse;
import com.connectify.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /**
     * POST /api/auth/login
     * Body: { "email": "...", "password": "..." }
     * Returns: JWT token + user profile
     */
    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ApiResponse.ok("Login successful", authService.login(request));
    }

    /**
     * POST /api/auth/signup
     * Body: { "username": "...", "email": "...", "password": "...", "bio": "..." }
     * Returns: JWT token + user profile
     */
    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<AuthResponse> signup(@Valid @RequestBody SignupRequest request) {
        return ApiResponse.ok("Account created successfully", authService.signup(request));
    }
}
