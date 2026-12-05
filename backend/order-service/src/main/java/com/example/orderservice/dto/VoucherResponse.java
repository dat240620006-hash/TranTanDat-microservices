package com.example.orderservice.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record VoucherResponse(
        Long id,
        String code,
        String description,
        Double discountPercent,
        BigDecimal discountAmount,
        BigDecimal minOrderAmount,
        Integer usageLimit,
        Integer usedCount,
        LocalDateTime expiryDate,
        Boolean isActive
) {}
