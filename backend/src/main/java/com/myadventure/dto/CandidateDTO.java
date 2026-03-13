package com.myadventure.dto;

import com.myadventure.model.enums.ServiceType;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record CandidateDTO(
    String id,
    ServiceType serviceType,
    String summary,
    String origin,
    String destination,
    LocalDateTime serviceDateTime,
    BigDecimal price,
    String currency,
    String details
) {}
