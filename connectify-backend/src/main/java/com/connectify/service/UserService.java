package com.connectify.service;

import com.connectify.dto.request.UpdateProfileRequest;
import com.connectify.dto.response.UserResponse;

import java.util.List;

public interface UserService {
    UserResponse getUserById(String id);
    UserResponse getUserByUsername(String username);
    UserResponse updateProfile(String currentUserId, String targetUserId, UpdateProfileRequest request);
    List<UserResponse> getAllUsers();
    UserResponse followUser(String currentUserId, String targetUserId);
    UserResponse unfollowUser(String currentUserId, String targetUserId);
}
