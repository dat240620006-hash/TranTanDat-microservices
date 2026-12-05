package com.example.productservice.dto;

import java.time.LocalDateTime;

public record ReviewResponse(
        Long id,
        String customerName,
        Integer rating,
        String comment,
        LocalDateTime createdAt,
        Long productId
) {}
