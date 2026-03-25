package com.connectify.service.impl;

import com.connectify.dto.response.NotificationResponse;
import com.connectify.dto.response.UserResponse;
import com.connectify.model.Notification;
import com.connectify.model.User;
import com.connectify.repository.NotificationRepository;
import com.connectify.repository.UserRepository;
import com.connectify.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository         userRepository;

    // ── Get notifications ────────────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public List<NotificationResponse> getNotificationsForUser(String userId) {
        List<Notification> notifications =
                notificationRepository.findByRecipientUserIdOrderByCreatedAtDesc(userId);

        // Batch-load all fromUsers to avoid N+1
        List<String> fromUserIds = notifications.stream()
                .map(Notification::getFromUserId)
                .distinct()
                .toList();

        Map<String, UserResponse> userMap = userRepository.findAllById(fromUserIds)
                .stream()
                .collect(Collectors.toMap(User::getId, UserResponse::from));

        return notifications.stream()
                .map(n -> NotificationResponse.from(n, userMap.get(n.getFromUserId())))
                .toList();
    }

    // ── Unread count ─────────────────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public long getUnreadCount(String userId) {
        return notificationRepository.countByRecipientUserIdAndReadFalse(userId);
    }

    // ── Mark all read ─────────────────────────────────────────────────────────

    @Override
    @Transactional
    public void markAllRead(String userId) {
        notificationRepository.markAllReadByUser(userId);
        log.info("Marked all notifications as read for user {}", userId);
    }
}
