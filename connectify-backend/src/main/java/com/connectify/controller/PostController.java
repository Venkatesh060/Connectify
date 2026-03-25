package com.connectify.controller;

import com.connectify.dto.request.CreatePostRequest;
import com.connectify.dto.request.UpdatePostRequest;
import com.connectify.dto.response.ApiResponse;
import com.connectify.dto.response.PostResponse;
import com.connectify.service.PostService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;


    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PostResponse> createPost(@Valid @RequestBody CreatePostRequest request) {
        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Post created", postService.createPost(userId, request));
    }


    @GetMapping
    public ApiResponse<List<PostResponse>> getAllPosts() {
        return ApiResponse.ok(postService.getAllPosts());
    }


    @GetMapping("/{id}")
    public ApiResponse<PostResponse> getPostById(@PathVariable String id) {
        return ApiResponse.ok(postService.getPostById(id));
    }


    @GetMapping("/user/{userId}")
    public ApiResponse<List<PostResponse>> getPostsByUser(@PathVariable String userId) {
        return ApiResponse.ok(postService.getPostsByUser(userId));
    }


    @PutMapping("/{id}")
    public ApiResponse<PostResponse> updatePost(
            @PathVariable String id,
            @Valid @RequestBody UpdatePostRequest request) {

        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Post updated", postService.updatePost(userId, id, request));
    }


    @DeleteMapping("/{id}")
    public ApiResponse<Void> deletePost(@PathVariable String id) {
        String userId = SecurityUtils.getCurrentUserId();
        postService.deletePost(userId, id);
        return ApiResponse.ok("Post deleted", null);
    }


    @PostMapping("/{postId}/like")
    public ApiResponse<PostResponse> likePost(@PathVariable String postId) {
        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Post liked", postService.likePost(userId, postId));
    }


    @PostMapping("/{postId}/unlike")
    public ApiResponse<PostResponse> unlikePost(@PathVariable String postId) {
        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Post unliked", postService.unlikePost(userId, postId));
    }
}
