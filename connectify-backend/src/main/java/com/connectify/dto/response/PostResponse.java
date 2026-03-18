package com.connectify.dto.response;

import com.connectify.model.Post;
import lombok.*;

import java.time.Instant;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PostResponse {

    private String id;
    private UserResponse user;
    private String content;
    private String imageUrl;
    private int likes;
    private List<String> likedBy;       // list of user IDs
    private int commentsCount;
    private Instant createdAt;
    private Instant updatedAt;

    public static PostResponse from(Post post) {
        return PostResponse.builder()
                .id(post.getId())
                .user(UserResponse.from(post.getUser()))
                .content(post.getContent())
                .imageUrl(post.getImageUrl())
                .likes(post.getLikes())
                .likedBy(post.getLikedBy().stream().map(u -> u.getId()).toList())
                .commentsCount(post.getComments() != null ? post.getComments().size() : 0)
                .createdAt(post.getCreatedAt())
                .updatedAt(post.getUpdatedAt())
                .build();
    }
}
