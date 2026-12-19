package com.example.customerservice.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CustomerRequest(
        @NotBlank(message = "Họ tên khách hàng không được để trống")
        @Size(max = 150, message = "Họ tên tối đa 150 ký tự")
        String fullName,

        @NotBlank(message = "Số điện thoại không được để trống")
        @Size(min = 9, max = 20, message = "Số điện thoại từ 9 đến 20 ký tự")
        String phone,

        @Email(message = "Email không đúng định dạng")
        @Size(max = 120, message = "Email tối đa 120 ký tự")
        String email,

        @NotBlank(message = "Địa chỉ giao hàng không được để trống")
        @Size(max = 255, message = "Địa chỉ tối đa 255 ký tự")
        String address,

        String membershipTier,

        String status
) {}
