package com.example.orderservice.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public record CustomerResponse(
        Long id,
        String fullName,
        String phone,
        String email,
        String address,
        String membershipTier,
        String status
) {}
