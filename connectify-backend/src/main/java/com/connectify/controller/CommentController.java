package com.connectify.controller;

import com.connectify.dto.request.AddCommentRequest;
import com.connectify.dto.response.ApiResponse;
import com.connectify.dto.response.CommentResponse;
import com.connectify.service.CommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts/{postId}/comments")
@RequiredArgsConstructor
public class CommentController {

    private final CommentService commentService;

    /**
     * POST /api/posts/{postId}/comments
     * Adds a comment to the given post.
     */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CommentResponse> addComment(
            @PathVariable String postId,
            @Valid @RequestBody AddCommentRequest request) {

        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Comment added", commentService.addComment(userId, postId, request));
    }

    /**
     * GET /api/posts/{postId}/comments
     * Returns all comments for the given post, sorted oldest first.
     */
    @GetMapping
    public ApiResponse<List<CommentResponse>> getComments(@PathVariable String postId) {
        return ApiResponse.ok(commentService.getCommentsForPost(postId));
    }

    /**
     * DELETE /api/posts/{postId}/comments/{commentId}
     * Deletes a comment. Allowed for comment author or post owner.
     */
    @DeleteMapping("/{commentId}")
    public ApiResponse<Void> deleteComment(
            @PathVariable String postId,
            @PathVariable String commentId) {

        String userId = SecurityUtils.getCurrentUserId();
        commentService.deleteComment(userId, postId, commentId);
        return ApiResponse.ok("Comment deleted", null);
    }
}
