package com.example.paymentservice.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.math.BigDecimal;

@JsonIgnoreProperties(ignoreUnknown = true)
public record OrderPaymentEvent(
        Long orderId,
        String orderCode,
        String action,
        BigDecimal finalAmount
) {}
