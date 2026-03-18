package com.connectify.service.impl;

import com.connectify.dto.request.UpdateProfileRequest;
import com.connectify.dto.response.UserResponse;
import com.connectify.exception.DuplicateFieldException;
import com.connectify.exception.ResourceNotFoundException;
import com.connectify.exception.UnauthorizedException;
import com.connectify.model.Notification;
import com.connectify.model.User;
import com.connectify.repository.NotificationRepository;
import com.connectify.repository.UserRepository;
import com.connectify.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserServiceImpl implements UserService {

    private final UserRepository         userRepository;
    private final NotificationRepository notificationRepository;

    // ── Read ─────────────────────────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public UserResponse getUserById(String id) {
        return UserResponse.from(findUser(id));
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getUserByUsername(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", username));
        return UserResponse.from(user);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserResponse::from)
                .toList();
    }

    // ── Update ────────────────────────────────────────────────────────────────

    @Override
    @Transactional
    public UserResponse updateProfile(String currentUserId, String targetUserId,
                                      UpdateProfileRequest request) {
        if (!currentUserId.equals(targetUserId)) {
            throw new UnauthorizedException("You can only edit your own profile");
        }

        User user = findUser(targetUserId);

        if (StringUtils.hasText(request.getUsername())
                && !request.getUsername().equals(user.getUsername())) {
            if (userRepository.existsByUsername(request.getUsername())) {
                throw new DuplicateFieldException("Username is already taken");
            }
            user.setUsername(request.getUsername());
        }

        if (StringUtils.hasText(request.getEmail())
                && !request.getEmail().equals(user.getEmail())) {
            if (userRepository.existsByEmail(request.getEmail())) {
                throw new DuplicateFieldException("Email is already registered");
            }
            user.setEmail(request.getEmail());
        }

        if (request.getBio()    != null) user.setBio(request.getBio());
        if (request.getAvatar() != null) user.setAvatar(request.getAvatar());

        return UserResponse.from(userRepository.save(user));
    }

    // ── Follow / Unfollow ────────────────────────────────────────────────────

    @Override
    @Transactional
    public UserResponse followUser(String currentUserId, String targetUserId) {
        if (currentUserId.equals(targetUserId)) {
            throw new UnauthorizedException("You cannot follow yourself");
        }

        User current = findUser(currentUserId);
        User target  = findUser(targetUserId);

        boolean alreadyFollowing = current.getFollowing().stream()
                .anyMatch(u -> u.getId().equals(targetUserId));

        if (!alreadyFollowing) {
            current.getFollowing().add(target);
            target.getFollowers().add(current);
            userRepository.save(current);
            userRepository.save(target);

            // Notification
            Notification notif = Notification.builder()
                    .recipientUserId(targetUserId)
                    .fromUserId(currentUserId)
                    .type(Notification.NotificationType.FOLLOW)
                    .build();
            notificationRepository.save(notif);
        }

        return UserResponse.from(userRepository.findById(targetUserId).orElseThrow());
    }

    @Override
    @Transactional
    public UserResponse unfollowUser(String currentUserId, String targetUserId) {
        User current = findUser(currentUserId);
        User target  = findUser(targetUserId);

        current.getFollowing().removeIf(u -> u.getId().equals(targetUserId));
        target.getFollowers().removeIf(u -> u.getId().equals(currentUserId));

        userRepository.save(current);
        userRepository.save(target);

        return UserResponse.from(userRepository.findById(targetUserId).orElseThrow());
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private User findUser(String id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));
    }
}
