package com.connectify.dto.response;

import com.connectify.model.Notification;
import lombok.*;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificationResponse {

    private String id;
    private String recipientUserId;
    private UserResponse fromUser;
    private String postId;
    private Notification.NotificationType type;
    private boolean read;
    private Instant createdAt;

    public static NotificationResponse from(Notification notification, UserResponse fromUser) {
        return NotificationResponse.builder()
                .id(notification.getId())
                .recipientUserId(notification.getRecipientUserId())
                .fromUser(fromUser)
                .postId(notification.getPostId())
                .type(notification.getType())
                .read(notification.isRead())
                .createdAt(notification.getCreatedAt())
                .build();
    }
}
