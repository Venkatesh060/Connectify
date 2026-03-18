package com.connectify.service;

import com.connectify.dto.request.CreatePostRequest;
import com.connectify.dto.request.UpdatePostRequest;
import com.connectify.dto.response.PostResponse;

import java.util.List;

public interface PostService {
    PostResponse createPost(String userId, CreatePostRequest request);
    List<PostResponse> getAllPosts();
    List<PostResponse> getPostsByUser(String userId);
    PostResponse getPostById(String postId);
    PostResponse updatePost(String userId, String postId, UpdatePostRequest request);
    void deletePost(String userId, String postId);
    PostResponse likePost(String userId, String postId);
    PostResponse unlikePost(String userId, String postId);
}
