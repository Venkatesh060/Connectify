package com.connectify.service.impl;

import com.connectify.dto.request.AddCommentRequest;
import com.connectify.dto.response.CommentResponse;
import com.connectify.exception.ResourceNotFoundException;
import com.connectify.exception.UnauthorizedException;
import com.connectify.model.Comment;
import com.connectify.model.Notification;
import com.connectify.model.Post;
import com.connectify.model.User;
import com.connectify.repository.CommentRepository;
import com.connectify.repository.NotificationRepository;
import com.connectify.repository.PostRepository;
import com.connectify.repository.UserRepository;
import com.connectify.service.CommentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class CommentServiceImpl implements CommentService {

    private final CommentRepository      commentRepository;
    private final PostRepository         postRepository;
    private final UserRepository         userRepository;
    private final NotificationRepository notificationRepository;

    // ── Add Comment ───────────────────────────────────────────────────────────

    @Override
    @Transactional
    public CommentResponse addComment(String userId, String postId, AddCommentRequest request) {
        User user = findUser(userId);
        Post post = findPost(postId);

        Comment comment = Comment.builder()
                .user(user)
                .post(post)
                .content(request.getContent())
                .build();

        comment = commentRepository.save(comment);

        // Notify post owner (skip if commenting on own post)
        if (!post.getUser().getId().equals(userId)) {
            Notification notif = Notification.builder()
                    .recipientUserId(post.getUser().getId())
                    .fromUserId(userId)
                    .postId(postId)
                    .type(Notification.NotificationType.COMMENT)
                    .build();
            notificationRepository.save(notif);
        }

        log.info("Comment added to post {} by user {}", postId, userId);
        return CommentResponse.from(comment);
    }

    // ── Get Comments ──────────────────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public List<CommentResponse> getCommentsForPost(String postId) {
        Post post = findPost(postId);
        return commentRepository.findByPostOrderByCreatedAtAsc(post)
                .stream()
                .map(CommentResponse::from)
                .toList();
    }

    // ── Delete Comment ────────────────────────────────────────────────────────

    @Override
    @Transactional
    public void deleteComment(String userId, String postId, String commentId) {
        // Verify post exists
        findPost(postId);

        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new ResourceNotFoundException("Comment", commentId));

        // Allow deletion by comment author OR post owner
        Post post = comment.getPost();
        boolean isCommentAuthor = comment.getUser().getId().equals(userId);
        boolean isPostOwner     = post.getUser().getId().equals(userId);

        if (!isCommentAuthor && !isPostOwner) {
            throw new UnauthorizedException("You are not allowed to delete this comment");
        }

        commentRepository.delete(comment);
        log.info("Comment {} deleted by user {}", commentId, userId);
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private User findUser(String userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
    }

    private Post findPost(String postId) {
        return postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post", postId));
    }
}
