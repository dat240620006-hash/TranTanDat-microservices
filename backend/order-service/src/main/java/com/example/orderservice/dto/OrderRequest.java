package com.example.orderservice.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record OrderRequest(
        @Size(max = 150, message = "Tên khách hàng tối đa 150 ký tự")
        String customerName,

        @Size(max = 20, message = "Số điện thoại tối đa 20 ký tự")
        String customerPhone,

        @Email(message = "Email không đúng định dạng")
        @Size(max = 100, message = "Email tối đa 100 ký tự")
        String customerEmail,

        @Size(max = 255, message = "Địa chỉ giao hàng tối đa 255 ký tự")
        String shippingAddress,

        @Size(max = 50, message = "Mã giảm giá tối đa 50 ký tự")
        String voucherCode,

        @NotEmpty(message = "Đơn hàng phải có sản phẩm")
        List<@NotNull @Valid OrderItemRequest> items
) {}
