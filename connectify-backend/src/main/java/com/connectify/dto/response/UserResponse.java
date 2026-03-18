package com.connectify.dto.response;

import com.connectify.model.User;
import lombok.*;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {

    private String id;
    private String username;
    private String email;
    private String bio;
    private String avatar;
    private int followersCount;
    private int followingCount;
    private int postsCount;
    private Instant createdAt;

    public static UserResponse from(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .bio(user.getBio())
                .avatar(user.getAvatar())
                .followersCount(user.getFollowers() != null ? user.getFollowers().size() : 0)
                .followingCount(user.getFollowing() != null ? user.getFollowing().size() : 0)
                .postsCount(user.getPosts() != null ? user.getPosts().size() : 0)
                .createdAt(user.getCreatedAt())
                .build();
    }
}
