package com.example.customerservice.dto;

import java.time.LocalDateTime;

public record CustomerResponse(
        Long id,
        String fullName,
        String phone,
        String email,
        String address,
        String membershipTier,
        String status,
        LocalDateTime createdAt
) {}
