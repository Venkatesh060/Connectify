package com.connectify.service.impl;

import com.connectify.dto.request.CreatePostRequest;
import com.connectify.dto.request.UpdatePostRequest;
import com.connectify.dto.response.PostResponse;
import com.connectify.exception.ResourceNotFoundException;
import com.connectify.exception.UnauthorizedException;
import com.connectify.model.Notification;
import com.connectify.model.Post;
import com.connectify.model.User;
import com.connectify.repository.NotificationRepository;
import com.connectify.repository.PostRepository;
import com.connectify.repository.UserRepository;
import com.connectify.service.PostService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class PostServiceImpl implements PostService {

    private final PostRepository         postRepository;
    private final UserRepository         userRepository;
    private final NotificationRepository notificationRepository;

    // ── Create ────────────────────────────────────────────────────────────────

    @Override
    @Transactional
    public PostResponse createPost(String userId, CreatePostRequest request) {
        User user = findUser(userId);

        Post post = Post.builder()
                .user(user)
                .content(request.getContent())
                .imageUrl(request.getImageUrl())
                .build();

        return PostResponse.from(postRepository.save(post));
    }

    // ── Read ──────────────────────────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public List<PostResponse> getAllPosts() {
        return postRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(PostResponse::from)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PostResponse> getPostsByUser(String userId) {
        User user = findUser(userId);
        return postRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(PostResponse::from)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PostResponse getPostById(String postId) {
        return PostResponse.from(findPost(postId));
    }

    // ── Update ────────────────────────────────────────────────────────────────

    @Override
    @Transactional
    public PostResponse updatePost(String userId, String postId, UpdatePostRequest request) {
        Post post = findPost(postId);
        assertOwner(post, userId);

        post.setContent(request.getContent());
        if (request.getImageUrl() != null) {
            post.setImageUrl(request.getImageUrl());
        }

        return PostResponse.from(postRepository.save(post));
    }

    // ── Delete ────────────────────────────────────────────────────────────────

    @Override
    @Transactional
    public void deletePost(String userId, String postId) {
        Post post = findPost(postId);
        assertOwner(post, userId);
        postRepository.delete(post);
        log.info("Post {} deleted by user {}", postId, userId);
    }

    // ── Like / Unlike ─────────────────────────────────────────────────────────

    @Override
    @Transactional
    public PostResponse likePost(String userId, String postId) {
        Post post     = findPost(postId);
        User liker    = findUser(userId);

        boolean alreadyLiked = post.getLikedBy().stream()
                .anyMatch(u -> u.getId().equals(userId));

        if (!alreadyLiked) {
            post.getLikedBy().add(liker);
            postRepository.save(post);

            // Notify post owner (not if liking own post)
            if (!post.getUser().getId().equals(userId)) {
                Notification notif = Notification.builder()
                        .recipientUserId(post.getUser().getId())
                        .fromUserId(userId)
                        .postId(postId)
                        .type(Notification.NotificationType.LIKE)
                        .build();
                notificationRepository.save(notif);
            }
        }

        return PostResponse.from(postRepository.findById(postId).orElseThrow());
    }

    @Override
    @Transactional
    public PostResponse unlikePost(String userId, String postId) {
        Post post = findPost(postId);
        post.getLikedBy().removeIf(u -> u.getId().equals(userId));
        return PostResponse.from(postRepository.save(post));
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private Post findPost(String postId) {
        return postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post", postId));
    }

    private User findUser(String userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
    }

    private void assertOwner(Post post, String userId) {
        if (!post.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You do not own this post");
        }
    }
}
