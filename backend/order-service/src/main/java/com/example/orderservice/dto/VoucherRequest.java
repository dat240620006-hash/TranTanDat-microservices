package com.example.orderservice.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record VoucherRequest(
        @NotBlank(message = "Mã voucher không được để trống")
        @Size(max = 50, message = "Mã voucher tối đa 50 ký tự")
        String code,

        @Size(max = 255, message = "Mô tả tối đa 255 ký tự")
        String description,

        @DecimalMin(value = "0.0", message = "Phần trăm giảm phải >= 0")
        @DecimalMax(value = "100.0", message = "Phần trăm giảm tối đa 100%")
        Double discountPercent,

        @PositiveOrZero(message = "Số tiền giảm phải >= 0")
        BigDecimal discountAmount,

        @PositiveOrZero(message = "Giá trị đơn tối thiểu phải >= 0")
        BigDecimal minOrderAmount,

        @Min(value = 1, message = "Số lượt sử dụng phải >= 1")
        Integer usageLimit,

        LocalDateTime expiryDate,

        Boolean isActive
) {}
