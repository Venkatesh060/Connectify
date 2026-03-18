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

    /**
     * POST /api/posts
     * Creates a new post for the authenticated user.
     */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PostResponse> createPost(@Valid @RequestBody CreatePostRequest request) {
        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Post created", postService.createPost(userId, request));
    }

    /**
     * GET /api/posts
     * Returns all posts sorted newest first.
     */
    @GetMapping
    public ApiResponse<List<PostResponse>> getAllPosts() {
        return ApiResponse.ok(postService.getAllPosts());
    }

    /**
     * GET /api/posts/{id}
     * Returns a single post by ID.
     */
    @GetMapping("/{id}")
    public ApiResponse<PostResponse> getPostById(@PathVariable String id) {
        return ApiResponse.ok(postService.getPostById(id));
    }

    /**
     * GET /api/posts/user/{userId}
     * Returns all posts for a specific user.
     */
    @GetMapping("/user/{userId}")
    public ApiResponse<List<PostResponse>> getPostsByUser(@PathVariable String userId) {
        return ApiResponse.ok(postService.getPostsByUser(userId));
    }

    /**
     * PUT /api/posts/{id}
     * Updates content/imageUrl of a post. Only the owner may update.
     */
    @PutMapping("/{id}")
    public ApiResponse<PostResponse> updatePost(
            @PathVariable String id,
            @Valid @RequestBody UpdatePostRequest request) {

        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Post updated", postService.updatePost(userId, id, request));
    }

    /**
     * DELETE /api/posts/{id}
     * Deletes a post. Only the owner may delete.
     */
    @DeleteMapping("/{id}")
    public ApiResponse<Void> deletePost(@PathVariable String id) {
        String userId = SecurityUtils.getCurrentUserId();
        postService.deletePost(userId, id);
        return ApiResponse.ok("Post deleted", null);
    }

    /**
     * POST /api/posts/{postId}/like
     * Likes the given post.
     */
    @PostMapping("/{postId}/like")
    public ApiResponse<PostResponse> likePost(@PathVariable String postId) {
        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Post liked", postService.likePost(userId, postId));
    }

    /**
     * POST /api/posts/{postId}/unlike
     * Removes the like from the given post.
     */
    @PostMapping("/{postId}/unlike")
    public ApiResponse<PostResponse> unlikePost(@PathVariable String postId) {
        String userId = SecurityUtils.getCurrentUserId();
        return ApiResponse.ok("Post unliked", postService.unlikePost(userId, postId));
    }
}
