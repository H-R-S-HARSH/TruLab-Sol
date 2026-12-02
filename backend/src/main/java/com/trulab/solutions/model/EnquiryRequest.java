package com.trulab.solutions.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record EnquiryRequest(
        @NotBlank String name,
        @NotBlank String institutionName,
        @NotBlank @Email String email,
        @NotBlank String phone,
        String department,
        String instrumentName,
        String application,
        String equipmentName
) {}
