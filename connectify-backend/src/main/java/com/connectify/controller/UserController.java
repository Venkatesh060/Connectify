package com.connectify.controller;

import com.connectify.dto.request.UpdateProfileRequest;
import com.connectify.dto.response.ApiResponse;
import com.connectify.dto.response.UserResponse;
import com.connectify.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /**
     * GET /api/users
     * Returns all users (used for Explore page).
     */
    @GetMapping
    public ApiResponse<List<UserResponse>> getAllUsers() {
        return ApiResponse.ok(userService.getAllUsers());
    }

    /**
     * GET /api/users/{id}
     * Returns a single user profile by ID.
     */
    @GetMapping("/{id}")
    public ApiResponse<UserResponse> getUserById(@PathVariable String id) {
        return ApiResponse.ok(userService.getUserById(id));
    }

    /**
     * GET /api/users/username/{username}
     * Returns a single user profile by username.
     */
    @GetMapping("/username/{username}")
    public ApiResponse<UserResponse> getUserByUsername(@PathVariable String username) {
        return ApiResponse.ok(userService.getUserByUsername(username));
    }

    /**
     * PUT /api/users/{id}
     * Updates the authenticated user's profile.
     * Only the owner can update their own profile.
     */
    @PutMapping("/{id}")
    public ApiResponse<UserResponse> updateProfile(
            @PathVariable String id,
            @Valid @RequestBody UpdateProfileRequest request) {

        String currentUserId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Profile updated", userService.updateProfile(currentUserId, id, request));
    }

    /**
     * POST /api/users/{id}/follow
     * Follow the user with the given ID.
     */
    @PostMapping("/{id}/follow")
    public ApiResponse<UserResponse> followUser(@PathVariable String id) {
        String currentUserId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Followed successfully", userService.followUser(currentUserId, id));
    }

    /**
     * POST /api/users/{id}/unfollow
     * Unfollow the user with the given ID.
     */
    @PostMapping("/{id}/unfollow")
    public ApiResponse<UserResponse> unfollowUser(@PathVariable String id) {
        String currentUserId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Unfollowed successfully", userService.unfollowUser(currentUserId, id));
    }
}
