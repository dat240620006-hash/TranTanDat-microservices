package com.example.productservice.dto;

public record ProductImageResponse(
        Long id,
        String imageUrl,
        Boolean isThumbnail,
        Long productId
) {}
