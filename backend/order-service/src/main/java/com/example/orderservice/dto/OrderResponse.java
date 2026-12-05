package com.example.orderservice.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(
        Long id,
        String orderCode,
        String customerName,
        String customerPhone,
        String customerEmail,
        String shippingAddress,
        BigDecimal totalAmount,
        String voucherCode,
        BigDecimal discountAmount,
        BigDecimal finalAmount,
        String status,
        LocalDateTime orderDate,
        List<OrderItemResponse> items
) {}
