package com.connectify.service;

import com.connectify.dto.request.AddCommentRequest;
import com.connectify.dto.response.CommentResponse;

import java.util.List;

public interface CommentService {
    CommentResponse addComment(String userId, String postId, AddCommentRequest request);
    List<CommentResponse> getCommentsForPost(String postId);
    void deleteComment(String userId, String postId, String commentId);
}
