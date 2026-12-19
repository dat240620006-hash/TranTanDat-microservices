package com.example.paymentservice.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record PaymentRequest(
        @NotNull(message = "Mã đơn hàng không được để trống")
        @Positive(message = "Mã đơn hàng phải lớn hơn 0")
        Long orderId,

        @Size(max = 50, message = "Mã code đơn hàng tối đa 50 ký tự")
        String orderCode,

        @NotNull(message = "Số tiền thanh toán không được để trống")
        @Positive(message = "Số tiền thanh toán phải lớn hơn 0")
        BigDecimal amount,

        String method,

        @Size(max = 255, message = "Ghi chú tối đa 255 ký tự")
        String note
) {}
