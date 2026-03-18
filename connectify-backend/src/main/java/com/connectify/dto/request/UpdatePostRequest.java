package com.connectify.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class UpdatePostRequest {

    @NotBlank(message = "Content is required")
    @Size(max = 280, message = "Post content must not exceed 280 characters")
    private String content;

    @Size(max = 500)
    private String imageUrl;
}
