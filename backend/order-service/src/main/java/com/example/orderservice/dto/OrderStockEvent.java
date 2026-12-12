package com.example.orderservice.dto;

import java.util.List;

public record OrderStockEvent(
        Long orderId,
        String orderCode,
        String action,
        List<OrderItemEvent> items
) {}
