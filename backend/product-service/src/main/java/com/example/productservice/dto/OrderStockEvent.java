package com.example.productservice.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public record OrderStockEvent(
        Long orderId,
        String orderCode,
        String action,
        List<OrderItemEvent> items
) {}
