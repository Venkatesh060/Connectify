package com.connectify.service;

import com.connectify.dto.response.NotificationResponse;

import java.util.List;

public interface NotificationService {
    List<NotificationResponse> getNotificationsForUser(String userId);
    long getUnreadCount(String userId);
    void markAllRead(String userId);
}
