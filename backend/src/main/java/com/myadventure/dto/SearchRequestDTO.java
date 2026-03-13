package com.myadventure.dto;

import com.myadventure.model.enums.ServiceType;
import java.time.LocalDate;
import java.util.List;

public record SearchRequestDTO(
    String origin,
    String destination,
    LocalDate departureDate,
    LocalDate returnDate,
    List<ServiceType> serviceTypes
) {}
