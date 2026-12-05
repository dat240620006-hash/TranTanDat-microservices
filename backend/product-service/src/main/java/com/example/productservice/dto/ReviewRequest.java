package com.example.productservice.dto;

import jakarta.validation.constraints.*;

public record ReviewRequest(
        @NotBlank(message = "Tên khách hàng không được để trống")
        @Size(max = 150, message = "Tên khách hàng tối đa 150 ký tự")
        String customerName,

        @NotNull(message = "Số sao đánh giá không được để trống")
        @Min(value = 1, message = "Đánh giá tối thiểu 1 sao")
        @Max(value = 5, message = "Đánh giá tối đa 5 sao")
        Integer rating,

        @Size(max = 1000, message = "Bình luận tối đa 1000 ký tự")
        String comment,

        @NotNull(message = "Mã sản phẩm không được để trống")
        @Positive(message = "Mã sản phẩm phải lớn hơn 0")
        Long productId
) {}
