package com.myadventure.external;

import com.myadventure.dto.CandidateDTO;
import com.myadventure.dto.SearchRequestDTO;
import com.myadventure.model.enums.ServiceType;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Component
public class RestaurantAdapter {
    public List<CandidateDTO> search(SearchRequestDTO req) {
        return List.of(
            new CandidateDTO(UUID.randomUUID().toString(), ServiceType.RESTAURANT,
                "La Terrasse " + req.destination(),
                req.origin(), req.destination(),
                req.departureDate().atTime(19, 0),
                new BigDecimal("45.00"), "USD",
                "French · ★4.6 · Reservation required · Tasting menu"),
            new CandidateDTO(UUID.randomUUID().toString(), ServiceType.RESTAURANT,
                "Street Bites " + req.destination(),
                req.origin(), req.destination(),
                req.departureDate().atTime(12, 0),
                new BigDecimal("12.00"), "USD",
                "Local · ★4.3 · Walk-in · Best local street food")
        );
    }
}
