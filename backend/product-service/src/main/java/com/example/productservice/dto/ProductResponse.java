package com.example.productservice.dto;

import java.math.BigDecimal;

public record ProductResponse(
        Long id,
        String name,
        String description,
        BigDecimal price,
        Integer quantity,
        String imageUrl,
        Boolean isFeatured,
        Long viewCount,
        Long categoryId,
        String categoryName,
        Long brandId,
        String brandName
) {}
