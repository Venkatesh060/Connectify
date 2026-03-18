package com.connectify.controller;

import com.connectify.dto.response.ApiResponse;
import com.connectify.dto.response.NotificationResponse;
import com.connectify.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    /**
     * GET /api/notifications
     * Returns all notifications for the authenticated user, newest first.
     */
    @GetMapping
    public ApiResponse<List<NotificationResponse>> getNotifications() {
        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok(notificationService.getNotificationsForUser(userId));
    }

    /**
     * GET /api/notifications/unread-count
     * Returns the count of unread notifications for the authenticated user.
     */
    @GetMapping("/unread-count")
    public ApiResponse<Map<String, Long>> getUnreadCount() {
        String userId = SecurityUtils.getCurrentUserId();
        long count    = notificationService.getUnreadCount(userId);
        return ApiResponse.ok(Map.of("unreadCount", count));
    }

    /**
     * PUT /api/notifications/mark-all-read
     * Marks all notifications as read for the authenticated user.
     */
    @PutMapping("/mark-all-read")
    public ApiResponse<Void> markAllRead() {
        String userId = SecurityUtils.getCurrentUserId();
        notificationService.markAllRead(userId);
        return ApiResponse.ok("All notifications marked as read", null);
    }
}
