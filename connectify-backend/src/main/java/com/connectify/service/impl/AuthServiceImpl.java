package com.connectify.service.impl;

import com.connectify.dto.request.LoginRequest;
import com.connectify.dto.request.SignupRequest;
import com.connectify.dto.response.AuthResponse;
import com.connectify.dto.response.UserResponse;
import com.connectify.exception.DuplicateFieldException;
import com.connectify.model.User;
import com.connectify.repository.UserRepository;
import com.connectify.security.jwt.JwtUtils;
import com.connectify.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthServiceImpl implements AuthService {

    private final UserRepository       userRepository;
    private final PasswordEncoder      passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils             jwtUtils;

    // ── Login ────────────────────────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        // Throws BadCredentialsException if credentials are wrong
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                // We authenticate by email – the authentication provider
                // calls UserDetailsService.loadUserByUsername(userId),
                // so we first resolve email → userId
                resolveUserIdByEmail(request.getEmail()),
                request.getPassword()
            )
        );

        User user  = userRepository.findByEmail(request.getEmail()).orElseThrow();
        String jwt = jwtUtils.generateToken(user.getId());
        log.info("User logged in: {}", user.getEmail());
        return new AuthResponse(jwt, UserResponse.from(user));
    }

    // ── Signup ───────────────────────────────────────────────────────────────

    @Override
    @Transactional
    public AuthResponse signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateFieldException("Email is already registered");
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateFieldException("Username is already taken");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .bio(request.getBio())
                .build();

        user = userRepository.save(user);
        String jwt = jwtUtils.generateToken(user.getId());
        log.info("New user registered: {}", user.getEmail());
        return new AuthResponse(jwt, UserResponse.from(user));
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private String resolveUserIdByEmail(String email) {
        return userRepository.findByEmail(email)
                .map(User::getId)
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));
    }
}
