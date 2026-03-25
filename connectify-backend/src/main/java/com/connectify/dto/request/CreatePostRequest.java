package com.connectify.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class CreatePostRequest {

    @NotBlank(message = "Post content is required")
    @Size(max = 280, message = "Post content must not exceed 280 characters")
    private String content;

    @Size(max = 500, message = "Image URL must not exceed 500 characters")
    private String imageUrl;
}
