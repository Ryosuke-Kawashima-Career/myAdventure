package com.myadventure.external;

import com.myadventure.dto.CandidateDTO;
import com.myadventure.dto.SearchRequestDTO;
import com.myadventure.model.enums.ServiceType;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Component
public class TransitAdapter {
    public List<CandidateDTO> search(SearchRequestDTO req) {
        return List.of(
            new CandidateDTO(UUID.randomUUID().toString(), ServiceType.TRANSIT,
                req.destination() + " Airport → City Centre",
                req.origin(), req.destination(),
                req.departureDate().atTime(10, 30),
                new BigDecimal("3.50"), "USD",
                "Metro Line 2 · 35 min · Platform 4"),
            new CandidateDTO(UUID.randomUUID().toString(), ServiceType.TRANSIT,
                req.destination() + " Airport Express",
                req.origin(), req.destination(),
                req.departureDate().atTime(10, 0),
                new BigDecimal("18.00"), "USD",
                "Express Train · 15 min · Non-stop")
        );
    }
}
