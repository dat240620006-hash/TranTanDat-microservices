package com.example.orderservice.dto;

import java.math.BigDecimal;
import java.util.List;

public record OrderStockEvent(
        Long orderId,
        String orderCode,
        String action,
        BigDecimal finalAmount,
        List<OrderItemEvent> items
) {}
