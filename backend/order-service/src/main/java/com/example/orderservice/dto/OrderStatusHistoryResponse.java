package com.example.orderservice.dto;

import java.time.LocalDateTime;

public record OrderStatusHistoryResponse(
        Long id,
        Long orderId,
        String previousStatus,
        String newStatus,
        String note,
        LocalDateTime updatedAt
) {}
