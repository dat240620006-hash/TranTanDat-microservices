package com.example.paymentservice.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PaymentResponse(
        Long id,
        String paymentCode,
        Long orderId,
        String orderCode,
        BigDecimal amount,
        String method,
        String status,
        String note,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}
