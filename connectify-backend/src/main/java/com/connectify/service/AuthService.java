package com.connectify.service;

import com.connectify.dto.request.LoginRequest;
import com.connectify.dto.request.SignupRequest;
import com.connectify.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse login(LoginRequest request);
    AuthResponse signup(SignupRequest request);
}
