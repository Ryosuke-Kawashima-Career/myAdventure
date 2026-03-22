package com.myadventure.dto;

import com.myadventure.model.enums.ServiceType;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record ItineraryItemDTO(
        String id,
        ServiceType serviceType,
        String summary,
        String origin,
        String destination,
        LocalDateTime serviceDateTime,
        BigDecimal price,
        String currency,
        String details,
        String status,
        LocalDateTime bookedAt,
        List<String> procedures
) {}
