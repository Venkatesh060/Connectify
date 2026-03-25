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


    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CommentResponse> addComment(
            @PathVariable String postId,
            @Valid @RequestBody AddCommentRequest request) {

        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Comment added", commentService.addComment(userId, postId, request));
    }


    @GetMapping
    public ApiResponse<List<CommentResponse>> getComments(@PathVariable String postId) {
        return ApiResponse.ok(commentService.getCommentsForPost(postId));
    }


    @DeleteMapping("/{commentId}")
    public ApiResponse<Void> deleteComment(
            @PathVariable String postId,
            @PathVariable String commentId) {

        String userId = SecurityUtils.getCurrentUserId();
        commentService.deleteComment(userId, postId, commentId);
        return ApiResponse.ok("Comment deleted", null);
    }
}
